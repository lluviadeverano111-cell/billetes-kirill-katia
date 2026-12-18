import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  RotateCcw,
  Shuffle,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  PERIFRASIS_CARDS,
  PERIFRASIS_CHOICE_DRILLS,
  PERIFRASIS_FLASHCARDS,
  type PerifrasisAccent,
  type PerifrasisCardData,
} from '../data/aisunPerifrasis';
import { seededShuffle, shuffleChoiceOptionsSequence } from '../utils/shuffle';
import { speakSpanish } from '../utils/speech';

interface PerifrasisPageProps {
  speechRate: number;
  selectedVoiceURI?: string;
}

type FlashcardDirection = 'ru-es' | 'es-ru';

const ACCENT_STYLES: Record<
  PerifrasisAccent,
  {
    border: string;
    topBar: string;
    title: string;
    formulaBg: string;
    formText: string;
    highlightBg: string;
  }
> = {
  blue: {
    border: 'border-blue-200/90',
    topBar: 'bg-blue-600',
    title: 'text-blue-950',
    formulaBg: 'bg-blue-50 text-blue-900 border-blue-200/80',
    formText: 'text-blue-800',
    highlightBg: 'bg-blue-100/90 text-blue-950',
  },
  teal: {
    border: 'border-teal-200/90',
    topBar: 'bg-teal-600',
    title: 'text-teal-950',
    formulaBg: 'bg-teal-50 text-teal-900 border-teal-200/80',
    formText: 'text-teal-800',
    highlightBg: 'bg-teal-100/90 text-teal-950',
  },
  amber: {
    border: 'border-amber-200/90',
    topBar: 'bg-amber-500',
    title: 'text-amber-950',
    formulaBg: 'bg-amber-50 text-amber-950 border-amber-200/80',
    formText: 'text-amber-800',
    highlightBg: 'bg-amber-100/90 text-amber-950',
  },
  rose: {
    border: 'border-rose-200/90',
    topBar: 'bg-rose-500',
    title: 'text-rose-950',
    formulaBg: 'bg-rose-50 text-rose-900 border-rose-200/80',
    formText: 'text-rose-800',
    highlightBg: 'bg-rose-100/90 text-rose-950',
  },
  indigo: {
    border: 'border-indigo-200/90',
    topBar: 'bg-indigo-600',
    title: 'text-indigo-950',
    formulaBg: 'bg-indigo-50 text-indigo-900 border-indigo-200/80',
    formText: 'text-indigo-800',
    highlightBg: 'bg-indigo-100/90 text-indigo-950',
  },
  emerald: {
    border: 'border-emerald-200/90',
    topBar: 'bg-emerald-600',
    title: 'text-emerald-950',
    formulaBg: 'bg-emerald-50 text-emerald-900 border-emerald-200/80',
    formText: 'text-emerald-800',
    highlightBg: 'bg-emerald-100/90 text-emerald-950',
  },
  violet: {
    border: 'border-violet-200/90',
    topBar: 'bg-violet-600',
    title: 'text-violet-950',
    formulaBg: 'bg-violet-50 text-violet-900 border-violet-200/80',
    formText: 'text-violet-800',
    highlightBg: 'bg-violet-100/90 text-violet-950',
  },
  cyan: {
    border: 'border-cyan-200/90',
    topBar: 'bg-cyan-600',
    title: 'text-cyan-950',
    formulaBg: 'bg-cyan-50 text-cyan-900 border-cyan-200/80',
    formText: 'text-cyan-800',
    highlightBg: 'bg-cyan-100/90 text-cyan-950',
  },
  orange: {
    border: 'border-orange-200/90',
    topBar: 'bg-orange-500',
    title: 'text-orange-950',
    formulaBg: 'bg-orange-50 text-orange-900 border-orange-200/80',
    formText: 'text-orange-800',
    highlightBg: 'bg-orange-100/90 text-orange-950',
  },
};

function renderHighlightedExample(sentence: string, highlight: string, highlightClass: string) {
  const idx = sentence.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx === -1) return sentence;
  const end = idx + highlight.length;
  return (
    <>
      {sentence.slice(0, idx)}
      <span className={`rounded px-1 py-0.5 font-semibold ${highlightClass}`}>
        {sentence.slice(idx, end)}
      </span>
      {sentence.slice(end)}
    </>
  );
}

function PerifrasisCard({
  card,
  onSpeak,
}: {
  card: PerifrasisCardData;
  onSpeak: (text: string) => void;
}) {
  const style = ACCENT_STYLES[card.accent];

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border ${style.border} bg-white shadow-xs`}
    >
      <div className={`h-1.5 w-full ${style.topBar}`} />

      <div className="flex flex-1 flex-col justify-between gap-3.5 p-4">
        <div className="space-y-2.5">
          <div className="space-y-0.5">
            <h2 className={`font-serif text-lg font-bold tracking-tight ${style.title}`}>
              {card.title}
            </h2>
            <p className="text-xs font-medium text-slate-600">{card.meaningRu}</p>
          </div>

          <div
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${style.formulaBg}`}
          >
            {card.formulaRu}
          </div>

          {card.impersonal && card.impersonalForms ? (
            <div className="space-y-2 rounded-xl border border-slate-200/80 bg-slate-50/75 p-3">
              <div className="space-y-1.5">
                {card.impersonalForms.map((entry) => (
                  <div
                    key={entry.form}
                    className="flex items-baseline justify-between gap-2 text-sm"
                  >
                    <span className={`font-bold ${style.formText}`}>{entry.form}</span>
                    <span className="text-xs text-slate-600">{entry.ru}</span>
                  </div>
                ))}
              </div>
              {card.impersonalNoteRu && (
                <p className="border-t border-slate-200/80 pt-2 text-[11px] leading-snug text-slate-500">
                  {card.impersonalNoteRu}
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-2 rounded-xl border border-slate-200/80 bg-slate-50/75 px-3 py-2.5">
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                {card.conjugations?.map((row) => (
                  <div key={row.pronoun} className="flex items-baseline justify-between gap-1.5">
                    <span className="text-slate-500 truncate">{row.pronoun}</span>
                    <span className={`font-bold whitespace-nowrap ${style.formText}`}>
                      {row.form}
                    </span>
                  </div>
                ))}
              </div>
              {card.extraNoteRu && (
                <p className="border-t border-slate-200/80 pt-1.5 text-[11px] leading-snug text-slate-500">
                  {card.extraNoteRu}
                </p>
              )}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-slate-50/50 p-3">
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm leading-snug text-slate-900">
              {renderHighlightedExample(card.exampleEs, card.exampleHighlight, style.highlightBg)}
            </p>
            <button
              type="button"
              onClick={() => onSpeak(card.exampleEs)}
              aria-label={`Прослушать пример: ${card.exampleEs}`}
              className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-white text-blue-700 hover:bg-sky-50 transition-colors"
            >
              <Volume2 className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-1 text-xs text-slate-500">{card.exampleRu}</p>
        </div>
      </div>
    </article>
  );
}

export function PerifrasisPage({ speechRate, selectedVoiceURI }: PerifrasisPageProps) {
  const [showExercises, setShowExercises] = useState(false);
  const [shuffleSalt, setShuffleSalt] = useState(() => Math.floor(Math.random() * 1_000_000));

  // Exercise 1: Complete the phrase (choice)
  const [choiceSelected, setChoiceSelected] = useState<Record<string, string>>({});

  // Exercise 2: Translation flashcards (RU -> ES and ES -> RU)
  const [direction, setDirection] = useState<FlashcardDirection>('ru-es');
  const [deckSalt, setDeckSalt] = useState<number>(0);
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [isRevealed, setIsRevealed] = useState<boolean>(false);

  const speak = (text: string) => {
    speakSpanish(text, {
      rate: speechRate,
      voiceURI: selectedVoiceURI,
    });
  };

  const shuffledChoiceOptions = useMemo(
    () =>
      shuffleChoiceOptionsSequence(
        PERIFRASIS_CHOICE_DRILLS.map((item) => ({
          key: item.id,
          options: item.options,
          correctIndex: item.options.indexOf(item.answer),
        })),
        shuffleSalt
      ),
    [shuffleSalt]
  );

  const flashcardDeck = useMemo(() => {
    if (deckSalt === 0) return PERIFRASIS_FLASHCARDS;
    return seededShuffle(PERIFRASIS_FLASHCARDS, 'perifrasis-flashcards', deckSalt);
  }, [deckSalt]);

  const activeCard = flashcardDeck[cardIndex] ?? flashcardDeck[0];

  const choiceCorrectCount = PERIFRASIS_CHOICE_DRILLS.filter(
    (item) => choiceSelected[item.id] === item.answer
  ).length;

  const handlePrevCard = () => {
    setIsRevealed(false);
    setCardIndex((prev) => (prev - 1 + flashcardDeck.length) % flashcardDeck.length);
  };

  const handleNextCard = () => {
    setIsRevealed(false);
    setCardIndex((prev) => (prev + 1) % flashcardDeck.length);
  };

  const handleShuffleDeck = () => {
    setDeckSalt((s) => s + 1);
    setCardIndex(0);
    setIsRevealed(false);
  };

  const handleSwitchDirection = (nextDir: FlashcardDirection) => {
    setDirection(nextDir);
    setIsRevealed(false);
  };

  return (
    <div id="aisun-perifrasis-root" className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold text-teal-700">
          Шпаргалка для говорения <span aria-hidden="true">·</span> {PERIFRASIS_CARDS.length}{' '}
          базовых начал фраз
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
          Начала фраз: глагольные перифразы
        </h1>
        <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
          Короткие карточки с готовыми началами фраз, формами глагола и одним примером. Выберите
          нужную карточку, добавьте инфинитив или герундий — и получится готовая фраза для пересказа
          текста и речи.
        </p>
      </header>

      {/* Compact 3x3 grid of square-like cards */}
      <section aria-label="Карточки с началами фраз">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PERIFRASIS_CARDS.map((card) => (
            <PerifrasisCard key={card.id} card={card} onSpeak={speak} />
          ))}
        </div>
      </section>

      {/* Collapsible exercises toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200/80 bg-white/95 px-5 py-4 shadow-xs">
        <div className="space-y-0.5">
          <p className="text-sm font-bold text-slate-900">Тренировка: достраиваем и переводим фразы</p>
          <p className="text-xs text-slate-600">
            Карточки для перевода (RU ↔ ES) и выбор правильного начала фразы по всем 9 конструкциям.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowExercises((prev) => !prev)}
          aria-expanded={showExercises}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
            showExercises
              ? 'border border-sky-200 bg-sky-50 text-blue-900 hover:bg-sky-100'
              : 'bg-blue-600 text-white hover:bg-blue-700 shadow-xs'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          {showExercises ? 'Скрыть упражнения' : 'Открыть упражнения'}
          {showExercises ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
      </div>

      {showExercises && (
        <div className="space-y-8">
          {/* Exercise 1: Swipeable / flippable RU <-> ES translation flashcards */}
          <section className="rounded-2xl border border-sky-200/80 bg-white p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-serif text-xl font-semibold text-slate-900">
                  1. Карточки на перевод (листаем и переводим)
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Переведите фразу вслух, нажмите на карточку, чтобы проверить себя, и листайте
                  дальше.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="tablist"
                  aria-label="Направление перевода"
                  className="inline-flex items-center gap-1 rounded-xl border border-sky-200/80 bg-sky-50/70 p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={direction === 'ru-es'}
                    onClick={() => handleSwitchDirection('ru-es')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      direction === 'ru-es'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    Русский → Испанский
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={direction === 'es-ru'}
                    onClick={() => handleSwitchDirection('es-ru')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      direction === 'es-ru'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    Испанский → Русский
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleShuffleDeck}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-sky-50 transition-colors"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  Перемешать
                </button>
              </div>
            </div>

            {activeCard && (
              <div className="mx-auto max-w-2xl space-y-4">
                <div
                  onClick={() => setIsRevealed((prev) => !prev)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setIsRevealed((prev) => !prev);
                    }
                  }}
                  className="group cursor-pointer rounded-2xl border-2 border-sky-200/90 bg-gradient-to-b from-white to-sky-50/40 p-6 sm:p-8 shadow-xs transition-colors hover:border-blue-300 focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1.5 text-blue-700">
                      <ArrowLeftRight className="h-3.5 w-3.5" />
                      {direction === 'ru-es' ? 'Переведите на испанский' : 'Переведите на русский'}
                    </span>
                    <span>
                      Карточка {cardIndex + 1} из {flashcardDeck.length}
                    </span>
                  </div>

                  {/* Prompt side */}
                  <div className="mt-5 flex items-start justify-between gap-3">
                    <p className="font-serif text-xl sm:text-2xl font-semibold leading-snug text-slate-900">
                      {direction === 'ru-es' ? activeCard.ru : activeCard.es}
                    </p>
                    {direction === 'es-ru' && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speak(activeCard.es);
                        }}
                        aria-label={`Прослушать: ${activeCard.es}`}
                        className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-white text-blue-700 hover:bg-sky-50"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Revealed translation side */}
                  <div className="mt-6 border-t border-sky-200/80 pt-5">
                    {isRevealed ? (
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-lg sm:text-xl font-bold leading-snug text-emerald-900">
                            {direction === 'ru-es' ? activeCard.es : activeCard.ru}
                          </p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speak(activeCard.es);
                            }}
                            aria-label={`Прослушать по-испански: ${activeCard.es}`}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs font-semibold text-teal-700">
                          Формула: {activeCard.formulaLabel}
                        </p>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-sm font-medium text-blue-700 group-hover:text-blue-800">
                        <Eye className="h-4 w-4" />
                        <span>Нажмите на карточку, чтобы открыть перевод</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Prev / Flip / Next controls */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handlePrevCard}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:bg-sky-50 transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Назад
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsRevealed((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-semibold text-blue-900 hover:bg-sky-100 transition-colors"
                  >
                    <Eye className="h-4 w-4" />
                    {isRevealed ? 'Скрыть перевод' : 'Показать перевод'}
                  </button>

                  <button
                    type="button"
                    onClick={handleNextCard}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 shadow-xs transition-colors"
                  >
                    Дальше
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Exercise 2: Complete the phrase (choice) */}
          <section className="rounded-2xl border border-sky-200/80 bg-white p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-serif text-xl font-semibold text-slate-900">
                  2. Выбери правильное начало фразы
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  Прочитайте фразу по-русски и выберите подходящую формулу и лицо.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-bold text-blue-800">
                  {choiceCorrectCount} / {PERIFRASIS_CHOICE_DRILLS.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setChoiceSelected({});
                    setShuffleSalt((s) => s + 1);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-blue-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Сбросить
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {PERIFRASIS_CHOICE_DRILLS.map((item, idx) => {
                const picked = choiceSelected[item.id];
                const isCorrect = picked === item.answer;
                const fullSentence = `${item.before}${item.answer}${item.after}`;
                const options = shuffledChoiceOptions[idx] ?? [];

                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/45 p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-slate-500">
                          {idx + 1}. {item.promptRu}
                        </p>
                        <p className="text-base font-medium text-slate-900">
                          {item.before}
                          <span
                            className={`inline-block min-w-[92px] rounded-md border px-2 py-0.5 text-center font-bold ${
                              !picked
                                ? 'border-dashed border-sky-400 bg-white text-sky-700'
                                : isCorrect
                                  ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                                  : 'border-rose-300 bg-rose-50 text-rose-800'
                            }`}
                          >
                            {picked ?? '___'}
                          </span>
                          {item.after}
                        </p>
                      </div>

                      {picked && (
                        <button
                          type="button"
                          onClick={() => speak(fullSentence)}
                          aria-label={`Прослушать: ${fullSentence}`}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-white text-blue-700 hover:bg-sky-50"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {options.map(({ value }) => {
                        const selectedThis = picked === value;
                        const correctOption = value === item.answer;

                        let btnClass =
                          'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-sky-50';
                        if (picked) {
                          if (correctOption) {
                            btnClass =
                              'border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold';
                          } else if (selectedThis) {
                            btnClass = 'border-rose-400 bg-rose-50 text-rose-900';
                          } else {
                            btnClass = 'border-slate-200 bg-white/60 text-slate-400';
                          }
                        }

                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() =>
                              setChoiceSelected((prev) => ({ ...prev, [item.id]: value }))
                            }
                            className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${btnClass}`}
                          >
                            {value}
                          </button>
                        );
                      })}
                    </div>

                    {picked && (
                      <div
                        className={`flex items-start gap-2 text-xs ${
                          isCorrect ? 'text-emerald-800' : 'text-rose-800'
                        }`}
                      >
                        {isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                        )}
                        <span>{item.explanationRu}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
