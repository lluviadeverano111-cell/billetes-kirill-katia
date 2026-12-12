import { useMemo, useState } from 'react';
import { Check, X, Volume2, RotateCcw, Languages } from 'lucide-react';
import {
  type ComprehensionQuestion,
  type MultipleChoiceQuestion,
  type TrueFalseQuestion,
} from '../data/billetes';
import { speakSpanish } from '../utils/speech';
import { shuffleChoiceOptionsSequence } from '../utils/shuffle';

interface QuestionsSectionProps {
  sectionId?: string;
  questions: ComprehensionQuestion[];
  onRecordQuestionResult: (questionId: string, isCorrect: boolean) => void;
  onResetQuestions: () => void;
}

type FilterMode = 'all' | 'choice' | 'true_false';

export function QuestionsSection({
  sectionId = 'sec-questions',
  questions,
  onRecordQuestionResult,
  onResetQuestions,
}: QuestionsSectionProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [showRuPrompts, setShowRuPrompts] = useState(false);
  const [revealedRuIds, setRevealedRuIds] = useState<Record<string, boolean>>({});

  const toggleQuestionRu = (id: string) => {
    setRevealedRuIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const [choiceAnswers, setChoiceAnswers] = useState<Record<string, number>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const [shuffleSalt] = useState(() => Math.floor(Math.random() * 100000));

  const shuffledChoiceOptions = useMemo(() => {
    const choiceQuestions = questions.filter(
      (q): q is MultipleChoiceQuestion => q.type === 'choice'
    );
    const sequences = shuffleChoiceOptionsSequence(
      choiceQuestions.map((q) => ({
        key: `${sectionId}:${q.id}`,
        options: q.options,
        correctIndex: q.correctIndex,
      })),
      shuffleSalt
    );
    const map: Record<string, Array<{ value: string; originalIdx: number }>> = {};
    choiceQuestions.forEach((q, idx) => {
      map[q.id] = sequences[idx];
    });
    return map;
  }, [questions, sectionId, shuffleSalt]);

  if (questions.length === 0) return null;

  const hasChoice = questions.some((q) => q.type === 'choice');
  const hasTf = questions.some((q) => q.type === 'true_false');

  const visibleQuestions = questions.filter((q) => filter === 'all' || q.type === filter);

  const hasAnyAnswer =
    Object.keys(choiceAnswers).length + Object.keys(tfAnswers).length > 0;

  const handleSelectChoice = (q: MultipleChoiceQuestion, optionIdx: number) => {
    if (choiceAnswers[q.id] !== undefined) return;
    setChoiceAnswers((prev) => ({ ...prev, [q.id]: optionIdx }));
    onRecordQuestionResult(q.id, optionIdx === q.correctIndex);
  };

  const handleSelectTf = (q: TrueFalseQuestion, value: boolean) => {
    if (tfAnswers[q.id] !== undefined) return;
    setTfAnswers((prev) => ({ ...prev, [q.id]: value }));
    onRecordQuestionResult(q.id, value === q.isTrue);
  };

  const handleResetAll = () => {
    setChoiceAnswers({});
    setTfAnswers({});
    onResetQuestions();
  };

  const renderQuestionCard = (q: ComprehensionQuestion, index: number) => {
    const numberStr = String(index + 1).padStart(2, '0');

    if (q.type === 'choice') {
      const selected = choiceAnswers[q.id];
      const answered = selected !== undefined;
      const isCorrect = selected === q.correctIndex;

      return (
        <article
          key={q.id}
          className="rounded-2xl border border-blue-200/80 bg-white p-6 shadow-xs space-y-4"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-blue-700 tabular-nums">
                Вопрос {numberStr} <span aria-hidden="true">·</span> Выбор ответа
              </p>
              <h3 className="text-base sm:text-lg font-semibold leading-snug text-slate-900">
                {q.questionEs}
              </h3>
              {showRuPrompts || revealedRuIds[q.id] ? (
                <p className="text-sm text-slate-500">{q.questionRu}</p>
              ) : (
                <button
                  type="button"
                  onClick={() => toggleQuestionRu(q.id)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-900"
                >
                  <Languages className="h-3.5 w-3.5" />
                  Смотреть перевод
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => speakSpanish(q.questionEs)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-blue-50/70 text-blue-700 hover:bg-blue-100 transition-colors"
              aria-label="Озвучить вопрос"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {(
              shuffledChoiceOptions[q.id] ??
              q.options.map((value, originalIdx) => ({ value, originalIdx }))
            ).map(({ value: opt, originalIdx: optIdx }) => {
              const isSelected = selected === optIdx;
              const isRight = optIdx === q.correctIndex;

              let optClass =
                'border-slate-200 bg-slate-50/50 text-slate-800 hover:border-blue-400 hover:bg-sky-50/80 hover:text-blue-950';
              if (answered) {
                if (isRight) {
                  optClass = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-medium';
                } else if (isSelected && !isRight) {
                  optClass = 'border-rose-300 bg-rose-50 text-rose-900';
                } else {
                  optClass = 'border-slate-200 bg-slate-50 text-slate-400';
                }
              }

              return (
                <button
                  key={`${q.id}-${optIdx}`}
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectChoice(q, optIdx)}
                  className={`flex min-h-[44px] items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${optClass}`}
                >
                  <span>{opt}</span>
                  {answered && isRight && <Check className="h-4 w-4 shrink-0 text-emerald-700" />}
                  {answered && isSelected && !isRight && (
                    <X className="h-4 w-4 shrink-0 text-rose-700" />
                  )}
                </button>
              );
            })}
          </div>

          {answered && (
            <div
              className={`rounded-xl border px-4 py-3 text-sm space-y-1 ${
                isCorrect
                  ? 'border-emerald-200 bg-emerald-50/90 text-emerald-950'
                  : 'border-rose-200 bg-rose-50/90 text-rose-950'
              }`}
              role="status"
            >
              <p className="flex items-center gap-1.5 font-semibold">
                {isCorrect ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" />
                    Верно!
                  </>
                ) : (
                  <>
                    <X className="h-4 w-4 text-rose-700" />
                    Неверно.
                  </>
                )}
              </p>
              <p className="text-slate-700">{q.explanationRu}</p>
              <p className="text-xs text-slate-600">
                В тексте: <span className="italic text-slate-800">«{q.sourceQuote}»</span>
              </p>
            </div>
          )}
        </article>
      );
    }

    const selected = tfAnswers[q.id];
    const answered = selected !== undefined;
    const isCorrect = selected === q.isTrue;

    return (
      <article
        key={q.id}
        className="rounded-2xl border border-teal-200/80 bg-white p-6 shadow-xs space-y-4"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-teal-700 tabular-nums">
              Вопрос {numberStr} <span aria-hidden="true">·</span> Verdadero o Falso
            </p>
            <h3 className="text-base sm:text-lg font-semibold leading-snug text-slate-900">
              «{q.statementEs}»
            </h3>
            {showRuPrompts || revealedRuIds[q.id] ? (
              <p className="text-sm text-slate-500">{q.statementRu}</p>
            ) : (
              <button
                type="button"
                onClick={() => toggleQuestionRu(q.id)}
                className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 hover:text-teal-900"
              >
                <Languages className="h-3.5 w-3.5" />
                Смотреть перевод
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => speakSpanish(q.statementEs)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-teal-100 bg-teal-50/70 text-teal-700 hover:bg-teal-100 transition-colors"
            aria-label="Озвучить утверждение"
          >
            <Volume2 className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {[
            { value: true, label: 'Verdadero (Верно)' },
            { value: false, label: 'Falso (Неверно)' },
          ].map((choice) => {
            const isSelected = selected === choice.value;
            const isRight = q.isTrue === choice.value;

            let btnClass =
              'border-slate-200 bg-slate-50/50 text-slate-800 hover:border-teal-400 hover:bg-teal-50/70 hover:text-teal-950';
            if (answered) {
              if (isRight) {
                btnClass = 'border-emerald-400 bg-emerald-50 text-emerald-950 font-semibold';
              } else if (isSelected && !isRight) {
                btnClass = 'border-rose-300 bg-rose-50 text-rose-900';
              } else {
                btnClass = 'border-slate-200 bg-slate-50 text-slate-400';
              }
            }

            return (
              <button
                key={String(choice.value)}
                type="button"
                disabled={answered}
                onClick={() => handleSelectTf(q, choice.value)}
                className={`flex min-h-[46px] items-center justify-between rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-teal-600 ${btnClass}`}
              >
                <span>{choice.label}</span>
                {answered && isRight && <Check className="h-4 w-4 text-emerald-700" />}
                {answered && isSelected && !isRight && <X className="h-4 w-4 text-rose-700" />}
              </button>
            );
          })}
        </div>

        {answered && (
          <div
            className={`rounded-xl border px-4 py-3 text-sm space-y-1 ${
              isCorrect
                ? 'border-emerald-200 bg-emerald-50/90 text-emerald-950'
                : 'border-rose-200 bg-rose-50/90 text-rose-950'
            }`}
            role="status"
          >
            <p className="flex items-center gap-1.5 font-semibold">
              {isCorrect ? (
                <>
                  <Check className="h-4 w-4 text-emerald-700" />
                  Правильный ответ!
                </>
              ) : (
                <>
                  <X className="h-4 w-4 text-rose-700" />
                  Неверный выбор.
                </>
              )}
            </p>
            <p className="text-slate-700">{q.explanationRu}</p>
            <p className="text-xs text-slate-600">
              В тексте: <span className="italic text-slate-800">«{q.sourceQuote}»</span>
            </p>
          </div>
        )}
      </article>
    );
  };

  return (
    <section id={sectionId} className="scroll-mt-24 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-blue-200/70 pb-3.5">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900">
            Вопросы по тексту билета
          </h2>
        </div>

        {hasAnyAnswer && (
          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-medium text-blue-800 hover:bg-blue-50 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить ответы
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-blue-100/70 p-1">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              filter === 'all' ? 'bg-white text-blue-950 shadow-xs' : 'text-blue-900/70 hover:text-blue-950'
            }`}
          >
            Все
          </button>
          {hasChoice && (
            <button
              type="button"
              onClick={() => setFilter('choice')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === 'choice'
                  ? 'bg-white text-blue-950 shadow-xs'
                  : 'text-blue-900/70 hover:text-blue-950'
              }`}
            >
              Выбор ответа
            </button>
          )}
          {hasTf && (
            <button
              type="button"
              onClick={() => setFilter('true_false')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                filter === 'true_false'
                  ? 'bg-white text-teal-900 shadow-xs'
                  : 'text-blue-900/70 hover:text-blue-950'
              }`}
            >
              Verdadero / Falso
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setShowRuPrompts((prev) => {
              const next = !prev;
              if (!next) setRevealedRuIds({});
              return next;
            });
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-white px-3.5 py-1.5 text-xs font-medium text-blue-900 hover:bg-blue-50 whitespace-nowrap"
        >
          <Languages className="h-3.5 w-3.5 text-blue-600" />
          {showRuPrompts ? 'Скрыть перевод' : 'Смотреть перевод'}
        </button>
      </div>

      <div className="space-y-4">
        {visibleQuestions.map((q) => {
          const globalIdx = questions.findIndex((item) => item.id === q.id);
          return renderQuestionCard(q, globalIdx);
        })}
      </div>
    </section>
  );
}
