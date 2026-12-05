import { useMemo, useState } from 'react';
import { Check, X, RotateCcw, ChevronLeft, ChevronRight, Volume2, Languages } from 'lucide-react';
import type { SentenceHalvesRound } from '../../data/billetes';
import { speakSpanish } from '../../utils/speech';

interface SentenceHalvesExerciseProps {
  sectionId?: string;
  rounds: SentenceHalvesRound[];
}

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed + 53;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  const sameOrder = arr.length > 1 && arr.every((el, idx) => el === items[idx]);
  if (sameOrder) {
    const first = arr[0];
    arr[0] = arr[arr.length - 1];
    arr[arr.length - 1] = first;
  }
  return arr;
}

export function SentenceHalvesExercise({
  sectionId = 'ex-halves',
  rounds,
}: SentenceHalvesExerciseProps) {
  const [pageIdx, setPageIdx] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [mismatchPair, setMismatchPair] = useState<{ left: string; right: string } | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);

  const page = rounds[pageIdx] ?? rounds[0];

  // Keep beginnings strictly in text sentence order; shuffle only endings
  const leftItems = page?.pairs ?? [];
  const rightItems = useMemo(
    () => (page ? shuffleWithSeed(page.pairs, pageIdx * 37 + 19) : []),
    [page, pageIdx]
  );

  if (!page) return null;

  const attemptMatch = (leftId: string, rightId: string) => {
    if (leftId === rightId) {
      const pair = page.pairs.find((p) => p.id === leftId);
      if (pair) {
        speakSpanish(`${pair.start} ${pair.end}`);
      }
      const nextMatched = new Set(matchedIds);
      nextMatched.add(leftId);
      setMatchedIds(nextMatched);
      setSelectedLeft(null);
      setSelectedRight(null);
      setMismatchPair(null);
    } else {
      setMismatchPair({ left: leftId, right: rightId });
      window.setTimeout(() => {
        setMismatchPair(null);
        setSelectedLeft(null);
        setSelectedRight(null);
      }, 550);
    }
  };

  const handleSelectLeft = (id: string) => {
    if (matchedIds.has(id) || mismatchPair) return;
    setSelectedLeft(id);
    if (selectedRight) {
      attemptMatch(id, selectedRight);
    }
  };

  const handleSelectRight = (id: string) => {
    if (matchedIds.has(id) || mismatchPair) return;
    setSelectedRight(id);
    if (selectedLeft) {
      attemptMatch(selectedLeft, id);
    }
  };

  const goPage = (delta: number) => {
    setPageIdx((prev) => (prev + delta + rounds.length) % rounds.length);
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedIds(new Set());
    setMismatchPair(null);
    setShowTranslation(false);
  };

  const resetCurrent = () => {
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedIds(new Set());
    setMismatchPair(null);
  };

  const allMatched = matchedIds.size === page.pairs.length;

  return (
    <section id={sectionId} className="scroll-mt-24 space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl sm:text-[26px] font-semibold text-slate-900">
            Упражнение 4. Соединение начала и конца фраз
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Соедините начало предложения слева с его продолжением справа.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowTranslation((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3.5 py-1.5 text-xs font-medium text-indigo-900 hover:bg-indigo-50 transition-colors whitespace-nowrap"
        >
          <Languages className="h-3.5 w-3.5 text-indigo-600" />
          {showTranslation ? 'Скрыть перевод' : 'Смотреть перевод'}
        </button>
      </div>

      <div className="rounded-2xl border border-indigo-200/90 bg-white p-6 md:p-7 shadow-xs">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-indigo-800">Начало фразы</p>
            {leftItems.map((pair) => {
              const isMatched = matchedIds.has(pair.id);
              const isSelected = selectedLeft === pair.id;
              const isMismatch = mismatchPair?.left === pair.id;

              let style =
                'border-indigo-200/80 bg-white text-slate-900 hover:border-indigo-500 hover:bg-indigo-50/60';
              if (isMatched) {
                style = 'border-emerald-300 bg-emerald-50 text-emerald-950';
              } else if (isMismatch) {
                style = 'border-rose-400 bg-rose-50 text-rose-900';
              } else if (isSelected) {
                style = 'border-indigo-500 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-400/30';
              }

              return (
                <div key={pair.id} className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={isMatched}
                      onClick={() => handleSelectLeft(pair.id)}
                      className={`flex min-h-[48px] flex-1 items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-indigo-600 ${style}`}
                    >
                      <span>{pair.start}</span>
                      {isMatched && <Check className="h-4 w-4 shrink-0 text-emerald-700" />}
                      {isMismatch && <X className="h-4 w-4 shrink-0 text-rose-700" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => speakSpanish(`${pair.start} ${pair.end}`)}
                      className="flex h-11 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200/70 bg-indigo-50/60 text-indigo-700 hover:bg-indigo-100 transition-colors"
                      aria-label={`Озвучить: ${pair.start}`}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  {showTranslation && (
                    <p className="pl-2 text-xs text-slate-500">{pair.translation}</p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-slate-500">Конец фразы</p>
            {rightItems.map((pair) => {
              const isMatched = matchedIds.has(pair.id);
              const isSelected = selectedRight === pair.id;
              const isMismatch = mismatchPair?.right === pair.id;

              let style =
                'border-slate-200 bg-white text-slate-800 hover:border-indigo-500 hover:bg-indigo-50/40';
              if (isMatched) {
                style = 'border-emerald-300 bg-emerald-50 text-emerald-950';
              } else if (isMismatch) {
                style = 'border-rose-400 bg-rose-50 text-rose-900';
              } else if (isSelected) {
                style = 'border-indigo-500 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-400/30';
              }

              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectRight(pair.id)}
                  className={`flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-indigo-600 ${style}`}
                >
                  <span>{pair.end}</span>
                  {isMatched && <Check className="h-4 w-4 shrink-0 text-emerald-700" />}
                  {isMismatch && <X className="h-4 w-4 shrink-0 text-rose-700" />}
                </button>
              );
            })}
          </div>
        </div>

        {allMatched && (
          <div
            className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
            role="status"
          >
            <div className="flex items-center gap-2 font-semibold">
              <Check className="h-4 w-4 text-emerald-700" />
              Готово! Все фразы соединены верно.
            </div>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-indigo-100 pt-4">
          <button
            type="button"
            onClick={resetCurrent}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            Заново
          </button>

          {rounds.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goPage(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-200 bg-white text-indigo-900 hover:bg-indigo-50 transition-colors focus-visible:outline-2 focus-visible:outline-indigo-600"
                aria-label="Предыдущий набор фраз"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => goPage(1)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition-colors focus-visible:outline-2 focus-visible:outline-indigo-600"
                aria-label="Следующий набор фраз"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
