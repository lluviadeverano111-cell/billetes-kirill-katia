import { useMemo, useState } from 'react';
import { Check, X, Volume2, RotateCcw, ArrowRight } from 'lucide-react';
import type { VerbComparisonDeck } from '../../data/subjuntivoTrainer';
import { shuffleChoiceOptionsSequence } from '../../utils/shuffle';
import { speakSpanish } from '../../utils/speech';

interface VerbComparisonCardsProps {
  deck: VerbComparisonDeck;
  speechRate: number;
  selectedVoiceURI?: string;
}

export function VerbComparisonCards({
  deck,
  speechRate,
  selectedVoiceURI,
}: VerbComparisonCardsProps) {
  const [shuffleSalt, setShuffleSalt] = useState(() => Math.floor(Math.random() * 100000));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedSide, setSelectedSide] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  // Randomize left/right position for every pair while avoiding repetitive same-side streaks
  const arrangedCards = useMemo(() => {
    const seq = shuffleChoiceOptionsSequence(
      deck.pairs.map((pair) => ({
        key: `${deck.id}:${pair.id}`,
        options: [
          { text: pair.subjuntivo, isSubj: true, tense: pair.subjTense },
          { text: pair.distractor, isSubj: false, tense: pair.distractorTense },
        ],
        correctIndex: 0,
      })),
      shuffleSalt
    );
    return deck.pairs.map((pair, idx) => ({
      pair,
      sides: seq[idx].map((entry) => entry.value),
    }));
  }, [deck, shuffleSalt]);

  const active = arrangedCards[currentIndex];
  const answered = selectedSide !== null;
  const pickedCorrect = answered && active ? active.sides[selectedSide]?.isSubj === true : false;

  const handlePick = (sideIdx: number) => {
    if (answered || !active) return;
    setSelectedSide(sideIdx);
    const chosen = active.sides[sideIdx];
    if (chosen?.isSubj) {
      setCorrectCount((prev) => prev + 1);
      speakSpanish(active.pair.subjuntivo, {
        rate: speechRate,
        voiceURI: selectedVoiceURI,
      });
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= arrangedCards.length) {
      setFinished(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedSide(null);
  };

  const handleRestart = () => {
    setShuffleSalt((prev) => prev + 17 + Math.floor(Math.random() * 1000));
    setCurrentIndex(0);
    setSelectedSide(null);
    setCorrectCount(0);
    setFinished(false);
  };

  if (!active) return null;

  return (
    <section className="rounded-2xl border border-indigo-200/90 bg-white p-6 sm:p-7 shadow-xs space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-indigo-100 pb-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-indigo-700 tabular-nums">
            {deck.difficultyLabel} <span aria-hidden="true">·</span> Пара{' '}
            {Math.min(currentIndex + 1, arrangedCards.length)} из {arrangedCards.length}
            {!finished && (
              <>
                {' '}
                <span aria-hidden="true">·</span> {active.pair.difficulty}
              </>
            )}
          </p>
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-slate-900">
            {deck.title}
          </h3>
          <p className="text-sm text-slate-600">{deck.subtitle}</p>
        </div>

        <div className="text-xs font-semibold text-slate-600 tabular-nums whitespace-nowrap">
          Верно: <span className="text-emerald-700">{correctCount}</span> / {arrangedCards.length}
        </div>
      </div>

      {finished ? (
        <div className="space-y-4 py-4 text-center">
          <p className="font-serif text-2xl font-semibold text-slate-900">
            Уровень пройден: {correctCount} из {arrangedCards.length}
          </p>
          <p className="mx-auto max-w-md text-sm text-slate-600">
            {correctCount === arrangedCards.length
              ? 'Идеальный результат! Можно смело переходить к следующему этапу.'
              : 'Попробуйте перемешать карточки и пройти этот уровень ещё раз, чтобы довести узнавание до автоматизма.'}
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            Перемешать и пройти заново
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <p className="text-center text-sm font-medium text-slate-600">
            На какой карточке <strong className="text-slate-900">Subjuntivo</strong>?{' '}
            <span className="text-slate-400">({active.pair.infinitive})</span>
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {active.sides.map((card, sideIdx) => {
              const isPicked = selectedSide === sideIdx;
              let cardClass =
                'border-indigo-200/90 bg-gradient-to-b from-white to-indigo-50/35 hover:border-indigo-500 hover:bg-indigo-50/70 text-slate-900';

              if (answered) {
                if (card.isSubj) {
                  cardClass =
                    'border-emerald-400 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-400/25';
                } else if (isPicked && !card.isSubj) {
                  cardClass = 'border-rose-400 bg-rose-50 text-rose-950';
                } else {
                  cardClass = 'border-slate-200 bg-slate-50/70 text-slate-500';
                }
              }

              return (
                <div
                  key={`${active.pair.id}-${sideIdx}`}
                  role="button"
                  tabIndex={answered ? -1 : 0}
                  onClick={() => handlePick(sideIdx)}
                  onKeyDown={(e) => {
                    if (!answered && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      handlePick(sideIdx);
                    }
                  }}
                  className={`relative flex min-h-[124px] flex-col items-center justify-center rounded-2xl border p-6 text-center transition-all focus-visible:outline-2 focus-visible:outline-indigo-600 ${
                    answered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                  } ${cardClass}`}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakSpanish(card.text, {
                        rate: speechRate,
                        voiceURI: selectedVoiceURI,
                      });
                    }}
                    aria-label={`Озвучить ${card.text}`}
                    className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-200/70 bg-white/90 text-indigo-700 hover:bg-indigo-100 transition-colors"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>

                  <span className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight">
                    {card.text}
                  </span>

                  {answered && (
                    <span
                      className={`mt-2.5 inline-flex items-center gap-1 text-xs font-semibold ${
                        card.isSubj ? 'text-emerald-800' : 'text-rose-700'
                      }`}
                    >
                      {card.isSubj ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          {card.tense}
                        </>
                      ) : (
                        <>
                          <X className="h-3.5 w-3.5" />
                          {card.tense}
                        </>
                      )}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {answered && (
            <div
              role="status"
              className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-sm ${
                pickedCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  : 'border-rose-200 bg-rose-50 text-rose-950'
              }`}
            >
              <div className="space-y-0.5 max-w-2xl">
                <p className="flex items-center gap-1.5 font-semibold">
                  {pickedCorrect ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700 shrink-0" />
                      Верно! «{active.pair.subjuntivo}» — это Subjuntivo.
                    </>
                  ) : (
                    <>
                      <X className="h-4 w-4 text-rose-700 shrink-0" />
                      Неверно. Subjuntivo здесь — «{active.pair.subjuntivo}».
                    </>
                  )}
                </p>
                <p className="text-xs sm:text-sm text-slate-700">{active.pair.explanationRu}</p>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-indigo-700 transition-colors whitespace-nowrap shrink-0"
              >
                <span>
                  {currentIndex + 1 >= arrangedCards.length
                    ? 'Завершить уровень'
                    : 'Следующая пара'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Subtle progress bar */}
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-indigo-100/80">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-200"
              style={{
                width: `${((currentIndex + (answered ? 1 : 0)) / arrangedCards.length) * 100}%`,
              }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
