import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { Header, type TrackId } from './components/Header';
import { BilletePage } from './components/BilletePage';
import { BILLETE_1 } from './data/billetes';
import { AISUN_BILLETES } from './data/aisunBilletes';
import {
  loadProgress,
  resetStoredProgress,
  saveProgress,
  type BilleteProgress,
} from './utils/storage';

export default function App() {
  const [activeTrack, setActiveTrack] = useState<TrackId>('kirill-katia');
  const [aisunFilter, setAisunFilter] = useState<string>('all');
  const [progress, setProgress] = useState<BilleteProgress>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const visibleAisunBilletes =
    aisunFilter === 'all'
      ? AISUN_BILLETES
      : AISUN_BILLETES.filter((b) => b.id === aisunFilter);

  const handleToggleMastered = (vocabId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredVocabIds.includes(vocabId);
      return {
        ...prev,
        masteredVocabIds: exists
          ? prev.masteredVocabIds.filter((id) => id !== vocabId)
          : [...prev.masteredVocabIds, vocabId],
      };
    });
  };

  const handleRecordQuestionResult = (questionId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const nextSet = new Set(prev.questionsCorrectIds);
      if (isCorrect) nextSet.add(questionId);
      else nextSet.delete(questionId);
      return { ...prev, questionsCorrectIds: Array.from(nextSet) };
    });
  };

  const handleResetQuestions = () => {
    setProgress((prev) => ({
      ...prev,
      questionsCorrectIds: [],
    }));
  };

  const handleJumpToSection = (sectionSuffix: string) => {
    const targetBilleteId =
      activeTrack === 'kirill-katia'
        ? BILLETE_1.id
        : (visibleAisunBilletes[0] ?? AISUN_BILLETES[0]).id;
    const el = document.getElementById(`${targetBilleteId}-${sectionSuffix}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50/70 via-slate-50 to-amber-50/40 text-slate-900">
      <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-teal-500 to-amber-400" />
      <Header
        activeTrack={activeTrack}
        onSelectTrack={setActiveTrack}
        onJumpToSection={handleJumpToSection}
      />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-8 sm:px-6 md:py-10">
        {activeTrack === 'kirill-katia' ? (
          <BilletePage
            key={BILLETE_1.id}
            billete={BILLETE_1}
            masteredVocabIds={progress.masteredVocabIds}
            vocabPosition="after-text"
            onToggleMastered={handleToggleMastered}
            onRecordQuestionResult={handleRecordQuestionResult}
            onResetQuestions={handleResetQuestions}
          />
        ) : (
          <div className="space-y-16">
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-sky-200/80 bg-white/95 p-2.5 shadow-xs">
              <button
                type="button"
                onClick={() => setAisunFilter('all')}
                className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  aisunFilter === 'all'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-sky-50 hover:text-blue-900'
                }`}
              >
                Все билеты
              </button>
              {AISUN_BILLETES.map((b) => {
                const isSelected = aisunFilter === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      setAisunFilter(b.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-slate-700 hover:bg-sky-50 hover:text-blue-900'
                    }`}
                  >
                    {b.tabLabel}
                  </button>
                );
              })}
            </div>

            {visibleAisunBilletes.map((billete, idx) => (
              <div
                key={billete.id}
                className={idx > 0 ? 'border-t-2 border-sky-200/80 pt-14' : ''}
              >
                <BilletePage
                  billete={billete}
                  masteredVocabIds={progress.masteredVocabIds}
                  vocabPosition="end"
                  onToggleMastered={handleToggleMastered}
                  onRecordQuestionResult={handleRecordQuestionResult}
                  onResetQuestions={handleResetQuestions}
                />
              </div>
            ))}
          </div>
        )}
      </main>

      <footer className="mt-14 border-t border-sky-200/70 bg-white/90">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-600 sm:px-6">
          <span className="font-semibold text-slate-800">
            {activeTrack === 'kirill-katia' ? BILLETE_1.titleEs : 'Для Айсун'}
          </span>

          <button
            type="button"
            onClick={() => setProgress(resetStoredProgress())}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-700 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Сбросить отметки
          </button>
        </div>
      </footer>
    </div>
  );
}
