import { useState, type ReactNode } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Languages,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import {
  REFERIROVANIE_CLICHES,
  REFERIROVANIE_TEXTS,
  type ReferirovanieText,
  type ReferirovanieVocabItem,
} from '../data/referirovanieTexts';
import { speakParagraphs, speakSpanish, stopSpeech } from '../utils/speech';

interface ReferirovaniePageProps {
  speechRate: number;
  selectedVoiceURI?: string;
}

function renderInteractiveParagraph(
  text: string,
  vocabulary: ReferirovanieVocabItem[],
  selectedVocabId: string | null,
  onSelectVocab: (item: ReferirovanieVocabItem) => void
): ReactNode[] {
  const lower = text.toLowerCase();
  const isLetter = (ch: string | undefined) => Boolean(ch && /\p{L}/u.test(ch));

  const matches: Array<{ start: number; end: number; item: ReferirovanieVocabItem; label: string }> =
    [];

  // Longest phrases first so multi-word B1 expressions match cleanly before single words
  const sortedVocab = [...vocabulary].sort((a, b) => b.phrase.length - a.phrase.length);

  for (const item of sortedVocab) {
    const target = item.phrase.toLowerCase();
    let searchFrom = 0;
    while (searchFrom < lower.length) {
      const idx = lower.indexOf(target, searchFrom);
      if (idx === -1) break;
      const end = idx + target.length;
      const prevOk = !isLetter(text[idx - 1]);
      const nextOk = !isLetter(text[end]);
      const overlaps = matches.some((m) => !(end <= m.start || idx >= m.end));
      if (prevOk && nextOk && !overlaps) {
        matches.push({ start: idx, end, item, label: text.slice(idx, end) });
        break;
      }
      searchFrom = idx + 1;
    }
  }

  matches.sort((a, b) => a.start - b.start);

  const nodes: ReactNode[] = [];
  let cursor = 0;

  matches.forEach((m, idx) => {
    if (m.start > cursor) {
      nodes.push(<span key={`t-${idx}`}>{text.slice(cursor, m.start)}</span>);
    }
    const isSelected = selectedVocabId === m.item.id;
    nodes.push(
      <button
        key={`v-${idx}-${m.item.id}`}
        type="button"
        onClick={() => onSelectVocab(m.item)}
        className={`inline cursor-pointer rounded-md px-1 py-0.5 text-left transition-colors underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-blue-600 ${
          isSelected
            ? 'bg-amber-100 text-amber-950 decoration-amber-500 font-semibold'
            : 'bg-sky-50/85 text-blue-950 decoration-sky-400 hover:bg-amber-50 hover:decoration-amber-400'
        }`}
      >
        {m.label}
      </button>
    );
    cursor = m.end;
  });

  if (cursor < text.length) {
    nodes.push(<span key="tail">{text.slice(cursor)}</span>);
  }
  return nodes;
}

interface ReferirovanieTextCardProps {
  article: ReferirovanieText;
  speechRate: number;
  selectedVoiceURI?: string;
}

function ReferirovanieTextCard({
  article,
  speechRate,
  selectedVoiceURI,
}: ReferirovanieTextCardProps) {
  const [selectedVocab, setSelectedVocab] = useState<ReferirovanieVocabItem | null>(null);
  const [selectedParagraphId, setSelectedParagraphId] = useState<number | null>(null);
  const [showTranslations, setShowTranslations] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [showSummaryRu, setShowSummaryRu] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [playingParagraphId, setPlayingParagraphId] = useState<number | null>(null);

  const speak = (phrase: string) => {
    setIsReading(false);
    setPlayingParagraphId(null);
    speakSpanish(phrase, {
      rate: speechRate,
      voiceURI: selectedVoiceURI,
    });
  };

  const handleToggleReadAll = () => {
    if (isReading) {
      stopSpeech();
      setIsReading(false);
      setPlayingParagraphId(null);
      return;
    }
    setIsReading(true);
    speakParagraphs(article.paragraphs, {
      rate: speechRate,
      voiceURI: selectedVoiceURI,
      onParagraphChange: (pId) => setPlayingParagraphId(pId),
      onEnd: () => {
        setIsReading(false);
        setPlayingParagraphId(null);
      },
    });
  };

  const handleToggleParagraph = (id: number, text: string) => {
    if (playingParagraphId === id && !isReading) {
      stopSpeech();
      setPlayingParagraphId(null);
      return;
    }
    setIsReading(false);
    setPlayingParagraphId(id);
    speakSpanish(text, {
      rate: speechRate,
      voiceURI: selectedVoiceURI,
      onEnd: () => setPlayingParagraphId((prev) => (prev === id ? null : prev)),
    });
  };

  return (
    <section className="space-y-6">
      <header className="space-y-1.5">
        <p className="text-xs font-semibold text-teal-700 tabular-nums">
          {article.levelLabel} <span aria-hidden="true">·</span> {article.topicLabel}
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 leading-tight">
          {article.titleEs}
        </h2>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
          <p className="max-w-2xl text-base leading-relaxed text-slate-600">{article.titleRu}</p>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowTranslations((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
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
              onClick={handleToggleReadAll}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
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
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        <div className="space-y-5 lg:col-span-8">
          <article className="rounded-2xl border border-sky-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-5">
            {article.paragraphs.map((paragraph) => {
              const isPlaying = playingParagraphId === paragraph.id;
              const showMobileCard =
                selectedVocab !== null && selectedParagraphId === paragraph.id;

              return (
                <div
                  key={paragraph.id}
                  className={`space-y-2 rounded-xl border-b border-sky-100/80 pb-5 last:border-b-0 last:pb-0 transition-colors ${
                    isPlaying ? 'bg-sky-50/70 -mx-3 px-3 py-3 ring-1 ring-sky-200/90' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1 inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold tabular-nums ${
                          isPlaying ? 'bg-blue-600 text-white' : 'bg-sky-100 text-blue-800'
                        }`}
                      >
                        {String(paragraph.id).padStart(2, '0')}
                      </span>
                      <p className="text-base sm:text-[18px] leading-[1.85] text-slate-900">
                        {renderInteractiveParagraph(
                          paragraph.es,
                          article.vocabulary,
                          selectedVocab?.id ?? null,
                          (item) => {
                            setSelectedVocab(item);
                            setSelectedParagraphId(paragraph.id);
                            speak(item.phrase);
                          }
                        )}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleParagraph(paragraph.id, paragraph.es)}
                      aria-label={
                        isPlaying
                          ? `Остановить абзац ${paragraph.id}`
                          : `Прослушать абзац ${paragraph.id}`
                      }
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isPlaying
                          ? 'border-blue-500 bg-blue-600 text-white hover:bg-blue-700'
                          : 'border-sky-100 bg-sky-50/70 text-blue-700 hover:bg-sky-100'
                      }`}
                    >
                      {isPlaying ? (
                        <Square className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Volume2 className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {showMobileCard && selectedVocab && (
                    <div className="ml-10 mt-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 lg:hidden">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-serif text-lg font-semibold text-slate-900">
                            {selectedVocab.phrase}
                          </p>
                          <p className="text-sm font-semibold text-blue-800">{selectedVocab.ru}</p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => speak(selectedVocab.phrase)}
                            className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-xs font-semibold text-blue-800"
                          >
                            <Volume2 className="h-3.5 w-3.5 text-blue-600" />
                            Звук
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedVocab(null);
                              setSelectedParagraphId(null);
                            }}
                            aria-label="Закрыть карточку"
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-amber-100"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {selectedVocab.noteRu}
                      </p>
                    </div>
                  )}

                  {showTranslations && (
                    <p className="pl-10 text-sm leading-relaxed text-slate-500">{paragraph.ru}</p>
                  )}
                </div>
              );
            })}
          </article>

          <div>
            <button
              type="button"
              onClick={() => setShowGuide((prev) => !prev)}
              aria-expanded={showGuide}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors shadow-xs ${
                showGuide
                  ? 'border-teal-300 bg-teal-50 text-teal-950 hover:bg-teal-100/80'
                  : 'border-teal-600 bg-teal-600 text-white hover:bg-teal-700'
              }`}
            >
              <span>
                {showGuide
                  ? 'Скрыть план, словарь B1 и пример реферирования'
                  : 'Открыть план, словарь B1 и пример реферирования'}
              </span>
              {showGuide ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>

          {showGuide && (
            <div className="space-y-6 rounded-2xl border border-teal-200/90 bg-white p-6 shadow-xs">
              {/* Plan */}
              <div className="space-y-3">
                <h3 className="font-serif text-xl font-semibold text-slate-900">
                  План устного реферирования
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {article.plan.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-xl border border-sky-100 bg-sky-50/45 p-3.5 space-y-1"
                    >
                      <p className="text-xs font-semibold text-blue-800">{item.step}</p>
                      <p className="text-sm font-semibold text-slate-900">{item.promptEs}</p>
                      <p className="text-xs text-slate-600">{item.hintRu}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Model Summary */}
              <div className="space-y-2.5 border-t border-slate-100 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold text-slate-900">
                    Пример готового реферирования (B1)
                  </h3>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowSummaryRu((prev) => !prev)}
                      className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-blue-900 hover:bg-sky-50"
                    >
                      <Languages className="h-3.5 w-3.5" />
                      {showSummaryRu ? 'Скрыть перевод' : 'Перевод'}
                    </button>
                    <button
                      type="button"
                      onClick={() => speak(article.modelSummaryEs)}
                      className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-blue-900 hover:bg-sky-100"
                    >
                      <Volume2 className="h-3.5 w-3.5 text-blue-600" />
                      Озвучить
                    </button>
                  </div>
                </div>
                <p className="rounded-xl border border-teal-100 bg-teal-50/35 p-4 text-sm sm:text-base leading-relaxed text-slate-900">
                  {article.modelSummaryEs}
                </p>
                {showSummaryRu && (
                  <p className="text-sm leading-relaxed text-slate-500">{article.modelSummaryRu}</p>
                )}
              </div>

              {/* B1 Vocab List */}
              <div className="space-y-3 border-t border-slate-100 pt-5">
                <h3 className="font-serif text-xl font-semibold text-slate-900">
                  Ключевая лексика B1 из текста ({article.vocabulary.length})
                </h3>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {article.vocabulary.map((v) => (
                    <div
                      key={v.id}
                      className="flex items-start justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/40 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900">{v.phrase}</p>
                        <p className="text-xs font-medium text-blue-800">{v.ru}</p>
                        <p className="mt-0.5 text-xs text-slate-600">{v.noteRu}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speak(v.phrase)}
                        aria-label={`Озвучить ${v.phrase}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-white text-blue-700 hover:bg-sky-50"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Desktop Sticky Word Popup (appears only when a highlighted B1 phrase is clicked) */}
        <aside className="hidden lg:block lg:sticky lg:top-24 lg:col-span-4">
          {selectedVocab && (
            <div className="rounded-2xl border border-amber-300/90 bg-white p-5 shadow-xs space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-slate-900 leading-snug">
                    {selectedVocab.phrase}
                  </h3>
                  <p className="mt-1 text-base font-semibold text-blue-700">{selectedVocab.ru}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => speak(selectedVocab.phrase)}
                    aria-label={`Озвучить ${selectedVocab.phrase}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-blue-700 hover:bg-sky-100"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedVocab(null);
                      setSelectedParagraphId(null);
                    }}
                    aria-label="Закрыть карточку"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-600">{selectedVocab.noteRu}</p>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}

export function ReferirovaniePage({ speechRate, selectedVoiceURI }: ReferirovaniePageProps) {
  const [showCliches, setShowCliches] = useState(false);

  return (
    <div id="aisun-referirovanie-root" className="space-y-10">
      <header className="space-y-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-teal-700">
            Подготовка к экзамену <span aria-hidden="true">·</span> уровень B1
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
            Тексты для реферирования (B1)
          </h1>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
            Три ёмких текста с базовой экзаменационной лексикой B1 (культура майя, гаджеты и
            популярные сериалы). Нажимайте на подчёркнутые слова и связки, чтобы увидеть перевод и
            заметку, а внизу каждого текста можно открыть план и пример готового пересказа.
          </p>
        </div>

        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setShowCliches((prev) => !prev)}
            aria-expanded={showCliches}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              showCliches
                ? 'border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100/80'
                : 'border-sky-200 bg-white text-blue-900 hover:bg-sky-50'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5 text-amber-600" />
            <span>
              {showCliches
                ? 'Скрыть клише для реферирования'
                : 'Открыть клише для реферирования (шпаргалка)'}
            </span>
            {showCliches ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>

          {showCliches && (
            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-amber-200/90 bg-white p-5 sm:grid-cols-2 shadow-xs">
              {REFERIROVANIE_CLICHES.map((group) => (
                <div key={group.stage} className="space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900">{group.stage}</h3>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item.es}
                        className="flex items-start justify-between gap-2 rounded-lg border border-amber-100 bg-amber-50/40 px-3 py-2 text-xs sm:text-sm"
                      >
                        <div>
                          <p className="font-semibold text-slate-900">{item.es}</p>
                          <p className="text-xs text-slate-600">{item.ru}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            speakSpanish(item.es.replace(/\.\.\./g, ''), {
                              rate: speechRate,
                              voiceURI: selectedVoiceURI,
                            })
                          }
                          aria-label={`Озвучить ${item.es}`}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-white text-blue-700 hover:bg-sky-50"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </header>

      {REFERIROVANIE_TEXTS.map((article, idx) => (
        <div
          key={article.id}
          className={idx > 0 ? 'border-t-2 border-sky-200/80 pt-10' : ''}
        >
          <ReferirovanieTextCard
            article={article}
            speechRate={speechRate}
            selectedVoiceURI={selectedVoiceURI}
          />
        </div>
      ))}
    </div>
  );
}
