import { useMemo, useState } from 'react';
import { Check, X, Volume2, Square, Languages, RotateCcw, Eye } from 'lucide-react';
import type {
  SubjuntivoParagraph,
  SubjuntivoTarget,
  SubjuntivoTextExercise,
  SubjuntivoTheoryBlock,
} from '../../data/subjuntivoTrainer';
import { speakParagraphs, speakSpanish, stopSpeech } from '../../utils/speech';
import { SubjuntivoTheoryDrawer } from './SubjuntivoTheoryDrawer';

interface SubjuntivoTextFinderProps {
  exercise: SubjuntivoTextExercise;
  theory?: SubjuntivoTheoryBlock;
  speechRate: number;
  selectedVoiceURI?: string;
}

interface ParsedToken {
  key: string;
  paragraphId: number;
  wordIndex: number;
  text: string;
  isWord: boolean;
  targetId?: string;
}

interface ResolvedTarget {
  id: string;
  paragraphId: number;
  tokenKeys: string[];
  target: SubjuntivoTarget;
}

function normalizeWord(word: string): string {
  return word.toLowerCase();
}

function tokenizeParagraph(paragraph: SubjuntivoParagraph): {
  tokens: ParsedToken[];
  resolvedTargets: ResolvedTarget[];
} {
  const tokens: ParsedToken[] = [];
  const wordRegex = /\p{L}+/gu;
  let cursor = 0;
  let wordIndex = 0;
  let sepIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = wordRegex.exec(paragraph.es)) !== null) {
    const start = match.index;
    const end = start + match[0].length;
    if (start > cursor) {
      tokens.push({
        key: `p${paragraph.id}-sep-${sepIdx++}`,
        paragraphId: paragraph.id,
        wordIndex: -1,
        text: paragraph.es.slice(cursor, start),
        isWord: false,
      });
    }
    tokens.push({
      key: `p${paragraph.id}-w-${wordIndex}`,
      paragraphId: paragraph.id,
      wordIndex,
      text: match[0],
      isWord: true,
    });
    wordIndex += 1;
    cursor = end;
  }

  if (cursor < paragraph.es.length) {
    tokens.push({
      key: `p${paragraph.id}-sep-${sepIdx++}`,
      paragraphId: paragraph.id,
      wordIndex: -1,
      text: paragraph.es.slice(cursor),
      isWord: false,
    });
  }

  const wordTokens = tokens.filter((t) => t.isWord);
  const resolvedTargets: ResolvedTarget[] = [];

  paragraph.targets.forEach((target, targetIdx) => {
    const targetWords = target.phrase.match(/\p{L}+/gu) ?? [];
    if (targetWords.length === 0) return;

    const wantedOccurrence = target.occurrence ?? 1;
    let seen = 0;

    for (let i = 0; i <= wordTokens.length - targetWords.length; i++) {
      let allMatch = true;
      for (let j = 0; j < targetWords.length; j++) {
        if (normalizeWord(wordTokens[i + j].text) !== normalizeWord(targetWords[j])) {
          allMatch = false;
          break;
        }
      }
      if (!allMatch) continue;

      seen += 1;
      if (seen === wantedOccurrence) {
        const targetId = `p${paragraph.id}-t-${targetIdx}`;
        const matchedKeys: string[] = [];
        for (let j = 0; j < targetWords.length; j++) {
          wordTokens[i + j].targetId = targetId;
          matchedKeys.push(wordTokens[i + j].key);
        }
        resolvedTargets.push({
          id: targetId,
          paragraphId: paragraph.id,
          tokenKeys: matchedKeys,
          target,
        });
        break;
      }
    }
  });

  return { tokens, resolvedTargets };
}

export function SubjuntivoTextFinder({
  exercise,
  theory,
  speechRate,
  selectedVoiceURI,
}: SubjuntivoTextFinderProps) {
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(() => new Set());
  const [checked, setChecked] = useState(false);
  const [showTranslations, setShowTranslations] = useState(false);
  const [isReading, setIsReading] = useState(false);

  const parsed = useMemo(() => {
    const paragraphs = exercise.paragraphs.map((p) => ({
      paragraph: p,
      ...tokenizeParagraph(p),
    }));
    const allTargets = paragraphs.flatMap((p) => p.resolvedTargets);
    const trapMap = new Map<string, string>();
    for (const p of exercise.paragraphs) {
      for (const hint of p.trapHints ?? []) {
        trapMap.set(`${p.id}:${normalizeWord(hint.word)}`, hint.noteRu);
      }
    }
    return { paragraphs, allTargets, trapMap };
  }, [exercise]);

  const totalTargets = parsed.allTargets.length;

  const evaluation = useMemo(() => {
    if (!checked) return null;

    const foundTargetIds = new Set<string>();
    const missedTargetIds = new Set<string>();

    for (const rt of parsed.allTargets) {
      // If student underlined any word in a compound form (e.g. "haya" or "haya dejado"), count it as found!
      const isHit = rt.tokenKeys.some((k) => selectedKeys.has(k));
      if (isHit) foundTargetIds.add(rt.id);
      else missedTargetIds.add(rt.id);
    }

    const wrongTokens: Array<{ key: string; word: string; paragraphId: number; hint?: string }> = [];
    for (const p of parsed.paragraphs) {
      for (const token of p.tokens) {
        if (!token.isWord) continue;
        if (selectedKeys.has(token.key) && !token.targetId) {
          wrongTokens.push({
            key: token.key,
            word: token.text,
            paragraphId: token.paragraphId,
            hint: parsed.trapMap.get(`${token.paragraphId}:${normalizeWord(token.text)}`),
          });
        }
      }
    }

    return {
      foundTargetIds,
      missedTargetIds,
      wrongTokens,
      foundCount: foundTargetIds.size,
      wrongCount: wrongTokens.length,
    };
  }, [checked, parsed, selectedKeys]);

  const handleToggleWord = (key: string) => {
    if (checked) return;
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const handleReset = () => {
    setSelectedKeys(new Set());
    setChecked(false);
  };

  const handleRevealAll = () => {
    const next = new Set<string>();
    for (const rt of parsed.allTargets) {
      for (const k of rt.tokenKeys) next.add(k);
    }
    setSelectedKeys(next);
    setChecked(true);
  };

  const handleToggleRead = () => {
    if (isReading) {
      stopSpeech();
      setIsReading(false);
      return;
    }
    setIsReading(true);
    speakParagraphs(exercise.paragraphs, {
      rate: speechRate,
      voiceURI: selectedVoiceURI,
      onEnd: () => setIsReading(false),
    });
  };

  const isPerfect =
    evaluation !== null &&
    evaluation.foundCount === totalTargets &&
    evaluation.wrongCount === 0;

  return (
    <section className="space-y-5">
      <div className="space-y-2">
        <p className="text-xs font-semibold text-blue-700 tabular-nums">
          {exercise.difficultyLabel} <span aria-hidden="true">·</span> Найти в тексте:{' '}
          {totalTargets} форм Subjuntivo
        </p>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1 max-w-3xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
              {exercise.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {exercise.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowTranslations((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                showTranslations
                  ? 'border-amber-300 bg-amber-50 text-amber-950'
                  : 'border-sky-200 bg-white text-blue-900 hover:bg-sky-50'
              }`}
            >
              <Languages className="h-3.5 w-3.5" />
              {showTranslations ? 'Скрыть перевод' : 'Перевод'}
            </button>

            <button
              type="button"
              onClick={handleToggleRead}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                isReading
                  ? 'bg-amber-600 text-white hover:bg-amber-700'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isReading ? (
                <>
                  <Square className="h-3 w-3 fill-current" />
                  Остановить
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" />
                  Озвучить текст
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Optional collapsible Theory button */}
      {theory && <SubjuntivoTheoryDrawer theory={theory} />}

      {/* Interactive Exam Text Canvas */}
      <article className="rounded-2xl border border-sky-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
        <div className="space-y-5">
          {parsed.paragraphs.map(({ paragraph, tokens }) => (
            <div
              key={paragraph.id}
              className="space-y-2 border-b border-sky-100/80 pb-5 last:border-b-0 last:pb-0"
            >
              <p className="text-lg sm:text-[19px] leading-[1.95] text-slate-900 select-none">
                {tokens.map((token) => {
                  if (!token.isWord) {
                    return <span key={token.key}>{token.text}</span>;
                  }

                  const isSelected = selectedKeys.has(token.key);

                  let wordClass =
                    'hover:bg-sky-100/80 hover:text-blue-950 text-slate-900';

                  if (!checked) {
                    if (isSelected) {
                      wordClass =
                        'bg-blue-100/90 text-blue-950 font-semibold underline decoration-blue-600 decoration-2 underline-offset-4';
                    }
                  } else if (evaluation) {
                    if (token.targetId && evaluation.foundTargetIds.has(token.targetId)) {
                      wordClass =
                        'bg-emerald-100/95 text-emerald-950 font-semibold underline decoration-emerald-600 decoration-2 underline-offset-4';
                    } else if (token.targetId && evaluation.missedTargetIds.has(token.targetId)) {
                      wordClass =
                        'bg-amber-100/95 text-amber-950 font-semibold underline decoration-amber-600 decoration-dashed decoration-2 underline-offset-4';
                    } else if (isSelected && !token.targetId) {
                      wordClass =
                        'bg-rose-100 text-rose-900 line-through decoration-rose-600 decoration-2';
                    } else {
                      wordClass = 'text-slate-600';
                    }
                  }

                  return (
                    <button
                      key={token.key}
                      type="button"
                      disabled={checked}
                      onClick={() => handleToggleWord(token.key)}
                      className={`inline cursor-pointer rounded px-0.5 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 disabled:cursor-default ${wordClass}`}
                    >
                      {token.text}
                    </button>
                  );
                })}
              </p>

              {showTranslations && (
                <p className="text-sm leading-relaxed text-slate-500">{paragraph.ru}</p>
              )}
            </div>
          ))}
        </div>

        {/* Action bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-sky-100 pt-4">
          <div className="text-xs sm:text-sm text-slate-600 tabular-nums">
            {!checked ? (
              <span>
                Подчёркнуто слов:{' '}
                <strong className="font-semibold text-slate-900">{selectedKeys.size}</strong>
              </span>
            ) : evaluation ? (
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-semibold text-emerald-800">
                  Найдено: {evaluation.foundCount} из {totalTargets}
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span
                  className={
                    evaluation.wrongCount > 0
                      ? 'font-semibold text-rose-700'
                      : 'text-slate-600'
                  }
                >
                  Ошибок: {evaluation.wrongCount}
                </span>
              </span>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!checked ? (
              <>
                {selectedKeys.size > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Очистить
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleRevealAll}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-blue-900 hover:bg-sky-50 whitespace-nowrap"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Показать ответы
                </button>
                <button
                  type="button"
                  onClick={() => setChecked(true)}
                  disabled={selectedKeys.size === 0}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-slate-300 transition-colors whitespace-nowrap"
                >
                  <Check className="h-4 w-4" />
                  Проверить текст
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-700 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" />
                Пройти текст ещё раз
              </button>
            )}
          </div>
        </div>

        {/* Post-check detailed breakdown */}
        {checked && evaluation && (
          <div className="space-y-4 border-t border-sky-100 pt-5">
            <div
              role="status"
              className={`rounded-xl border px-4 py-3 text-sm ${
                isPerfect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  : 'border-amber-200 bg-amber-50/80 text-amber-950'
              }`}
            >
              <p className="flex items-center gap-2 font-semibold">
                {isPerfect ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700 shrink-0" />
                    Отлично! Все {totalTargets} форм Subjuntivo найдены без единой ошибки.
                  </>
                ) : (
                  <>
                    Найдено {evaluation.foundCount} из {totalTargets}. Зелёным отмечены найденные,
                    жёлтым пунктиром — пропущенные Subjuntivo, красным — лишние слова.
                  </>
                )}
              </p>
            </div>

            {evaluation.wrongTokens.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-rose-800">
                  Почему эти слова — НЕ Subjuntivo:
                </h3>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {evaluation.wrongTokens.map((wt) => (
                    <div
                      key={wt.key}
                      className="flex items-start gap-2 rounded-xl border border-rose-200/80 bg-rose-50/40 px-3.5 py-2.5 text-xs sm:text-sm"
                    >
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                      <div>
                        <span className="font-semibold text-rose-950">{wt.word}</span>
                        <p className="mt-0.5 text-xs text-slate-700">
                          {wt.hint ?? 'Это слово не является глаголом в Subjuntivo.'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-900">
                Разбор всех Subjuntivo в тексте ({totalTargets}):
              </h3>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {parsed.allTargets.map((rt) => {
                  const found = evaluation.foundTargetIds.has(rt.id);
                  return (
                    <div
                      key={rt.id}
                      className={`rounded-xl border px-3.5 py-3 text-xs sm:text-sm space-y-1 ${
                        found
                          ? 'border-emerald-200 bg-emerald-50/50'
                          : 'border-amber-300/80 bg-amber-50/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          {found ? (
                            <Check className="h-4 w-4 shrink-0 text-emerald-700" />
                          ) : (
                            <span className="text-xs font-semibold text-amber-800">Пропущено:</span>
                          )}
                          <span className="font-serif text-base font-semibold text-slate-900 truncate">
                            {rt.target.phrase}
                          </span>
                          <span className="text-xs text-slate-500">({rt.target.infinitive})</span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            speakSpanish(rt.target.phrase, {
                              rate: speechRate,
                              voiceURI: selectedVoiceURI,
                            })
                          }
                          aria-label={`Озвучить ${rt.target.phrase}`}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-white text-blue-700 hover:bg-sky-50"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="text-xs font-medium text-blue-900">
                        {rt.target.tense} <span aria-hidden="true">·</span> триггер:{' '}
                        <span className="italic">{rt.target.trigger}</span>
                      </p>
                      <p className="text-xs text-slate-600">{rt.target.noteRu}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </article>
    </section>
  );
}
