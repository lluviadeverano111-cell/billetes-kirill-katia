import { useEffect, useState } from 'react';
import { RotateCcw, Sun } from 'lucide-react';
import { Header, type TrackId } from './components/Header';
import { BilletePage, RECORDED_VOICE_URI } from './components/BilletePage';
import { ReferirovaniePage } from './components/ReferirovaniePage';
import { PerifrasisPage } from './components/PerifrasisPage';
import { SubjuntivoTrainerPage } from './components/subjuntivo/SubjuntivoTrainerPage';
import { KIRILL_KATIA_BILLETES } from './data/kirillKatiaBilletes';
import { AISUN_BILLETES } from './data/aisunBilletes';
import { TULYA_BILLETE } from './data/tulyaBillete';
import {
  getSpanishVoices,
  stopSpeech,
  subscribeToVoices,
  type SpanishVoiceOption,
} from './utils/speech';
import {
  loadProgress,
  resetStoredProgress,
  saveProgress,
  type BilleteProgress,
} from './utils/storage';

export default function App() {
  const [activeTrack, setActiveTrack] = useState<TrackId>('kirill-katia');
  const [kirillFilter, setKirillFilter] = useState<string>('all');
  const [aisunFilter, setAisunFilter] = useState<string>('referirovanie');
  const [progress, setProgress] = useState<BilleteProgress>(() => loadProgress());

  // Single global speech rate & voice controls shared across all billetes
  const [speechRate, setSpeechRate] = useState<number>(0.9);
  const [spanishVoices, setSpanishVoices] = useState<SpanishVoiceOption[]>(() =>
    getSpanishVoices()
  );
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>(RECORDED_VOICE_URI);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    const refreshVoices = () => setSpanishVoices(getSpanishVoices());
    refreshVoices();
    return subscribeToVoices(refreshVoices);
  }, []);

  const visibleKirillBilletes =
    kirillFilter === 'all'
      ? KIRILL_KATIA_BILLETES
      : KIRILL_KATIA_BILLETES.filter((b) => b.id === kirillFilter);

  const visibleAisunBilletes =
    aisunFilter === 'all'
      ? AISUN_BILLETES
      : AISUN_BILLETES.filter((b) => b.id === aisunFilter);

  const isAisunReferirovanie = activeTrack === 'aisun' && aisunFilter === 'referirovanie';
  const isAisunSubjuntivo = activeTrack === 'aisun' && aisunFilter === 'subjuntivo';
  const isAisunPerifrasis = activeTrack === 'aisun' && aisunFilter === 'perifrasis';
  const trackHasRecordedAudio =
    activeTrack === 'aisun' &&
    !isAisunReferirovanie &&
    !isAisunSubjuntivo &&
    !isAisunPerifrasis;
  const effectiveVoiceURI =
    selectedVoiceURI === RECORDED_VOICE_URI && trackHasRecordedAudio
      ? RECORDED_VOICE_URI
      : spanishVoices.some((v) => v.voiceURI === selectedVoiceURI)
        ? selectedVoiceURI
        : trackHasRecordedAudio
          ? RECORDED_VOICE_URI
          : (spanishVoices[0]?.voiceURI ?? '');
  const browserVoiceURI =
    effectiveVoiceURI && effectiveVoiceURI !== RECORDED_VOICE_URI ? effectiveVoiceURI : undefined;

  const handleSelectTrack = (track: TrackId) => {
    stopSpeech();
    setActiveTrack(track);
    if (track === 'aisun') {
      setSelectedVoiceURI(RECORDED_VOICE_URI);
    }
  };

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
        ? (visibleKirillBilletes[0] ?? KIRILL_KATIA_BILLETES[0]).id
        : activeTrack === 'tulya'
          ? TULYA_BILLETE.id
          : (visibleAisunBilletes[0] ?? AISUN_BILLETES[0]).id;

    const el = document.getElementById(`${targetBilleteId}-${sectionSuffix}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const footerLabel =
    activeTrack === 'kirill-katia'
      ? `Для Кирилла и Кати · ${KIRILL_KATIA_BILLETES.length} билетов`
      : activeTrack === 'tulya'
        ? TULYA_BILLETE.titleEs
        : isAisunReferirovanie
          ? 'Для Айсун · Реферирование (B1)'
          : isAisunSubjuntivo
            ? 'Для Айсун · Subjuntivo (тренажёр)'
            : isAisunPerifrasis
              ? 'Для Айсун · Начала фраз (перифразы)'
              : `Для Айсун · ${AISUN_BILLETES.length} билетов`;

  const audioControlsBar = (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-200/70 bg-white/90 px-4 py-2.5 shadow-xs">
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-slate-600">Темп речи:</span>
        <div className="inline-flex items-center gap-1 rounded-lg border border-sky-200/80 bg-sky-50/60 p-0.5">
          {[
            { value: 0.75, label: '0.75×' },
            { value: 0.9, label: '0.9×' },
            { value: 1, label: '1×' },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setSpeechRate(opt.value)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                speechRate === opt.value
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:bg-white hover:text-blue-900'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {(trackHasRecordedAudio || spanishVoices.length > 0) && (
        <label className="flex items-center gap-2 text-xs font-medium text-slate-600">
          <span>Голос:</span>
          <select
            value={effectiveVoiceURI}
            onChange={(e) => {
              stopSpeech();
              setSelectedVoiceURI(e.target.value);
            }}
            className="max-w-[240px] truncate rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-blue-500 focus:outline-none"
          >
            {trackHasRecordedAudio && (
              <option value={RECORDED_VOICE_URI}>Живой голос · студийная запись</option>
            )}
            {spanishVoices.slice(0, 12).map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>
                {v.label}
              </option>
            ))}
          </select>
        </label>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-sky-50/70 via-slate-50 to-amber-50/40 text-slate-900">
      <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-teal-500 to-amber-400" />
      <Header
        activeTrack={activeTrack}
        onSelectTrack={handleSelectTrack}
        onJumpToSection={handleJumpToSection}
      />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-8 sm:px-6 md:py-10">
        {activeTrack === 'kirill-katia' ? (
          <div className="space-y-10">
            <div className="space-y-3">
              <div
                role="tablist"
                aria-label="Билеты для Кирилла и Кати"
                className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-sky-200/80 bg-white/95 p-3 shadow-xs"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={kirillFilter === 'all'}
                  onClick={() => {
                    stopSpeech();
                    setKirillFilter('all');
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    kirillFilter === 'all'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-50 text-slate-700 hover:bg-sky-50 hover:text-blue-900'
                  }`}
                >
                  Все {KIRILL_KATIA_BILLETES.length} билетов
                </button>
                {KIRILL_KATIA_BILLETES.map((b) => {
                  const isSelected = kirillFilter === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        stopSpeech();
                        setKirillFilter(b.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        isSelected
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-50 text-slate-700 hover:bg-sky-50 hover:text-blue-900'
                      }`}
                    >
                      {b.tabLabel}
                    </button>
                  );
                })}
              </div>

              {audioControlsBar}
            </div>

            {visibleKirillBilletes.map((billete, idx) => (
              <div
                key={billete.id}
                className={idx > 0 ? 'border-t-2 border-sky-200/80 pt-12' : ''}
              >
                <BilletePage
                  billete={billete}
                  masteredVocabIds={progress.masteredVocabIds}
                  vocabPosition="after-text"
                  showBilleteNumber
                  speechRate={speechRate}
                  selectedVoiceURI={effectiveVoiceURI}
                  onToggleMastered={handleToggleMastered}
                  onRecordQuestionResult={handleRecordQuestionResult}
                  onResetQuestions={handleResetQuestions}
                />
              </div>
            ))}
          </div>
        ) : activeTrack === 'tulya' ? (
          <div className="space-y-6">
            {audioControlsBar}

            <BilletePage
              key={TULYA_BILLETE.id}
              billete={TULYA_BILLETE}
              masteredVocabIds={progress.masteredVocabIds}
              vocabPosition="after-text"
              speechRate={speechRate}
              selectedVoiceURI={effectiveVoiceURI}
              onToggleMastered={handleToggleMastered}
              onRecordQuestionResult={handleRecordQuestionResult}
              onResetQuestions={handleResetQuestions}
            />
          </div>
        ) : (
          <div className="space-y-10">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-sky-200/80 bg-white/95 p-3 shadow-xs">
                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setAisunFilter('referirovanie');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`rounded-xl px-4 py-2 text-sm sm:text-base font-bold tracking-tight transition-colors whitespace-nowrap shrink-0 ${
                    aisunFilter === 'referirovanie'
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'border border-teal-200 bg-teal-50/80 text-teal-950 hover:bg-teal-100'
                  }`}
                >
                  Реферирование · B1
                </button>

                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setAisunFilter('subjuntivo');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`rounded-xl px-4 py-2 text-sm sm:text-base font-bold tracking-tight transition-colors whitespace-nowrap shrink-0 ${
                    aisunFilter === 'subjuntivo'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'border border-indigo-200 bg-indigo-50/80 text-indigo-950 hover:bg-indigo-100'
                  }`}
                >
                  Subjuntivo · найти в тексте
                </button>

                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setAisunFilter('perifrasis');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`rounded-xl px-4 py-2 text-sm sm:text-base font-bold tracking-tight transition-colors whitespace-nowrap shrink-0 ${
                    aisunFilter === 'perifrasis'
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'border border-amber-200 bg-amber-50/80 text-amber-950 hover:bg-amber-100'
                  }`}
                >
                  Начала фраз · перифразы
                </button>

                <span
                  aria-hidden="true"
                  className="hidden h-6 w-px bg-sky-200/90 sm:inline-block"
                />

                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setAisunFilter('all');
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    aisunFilter === 'all'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-50 text-slate-700 hover:bg-sky-50 hover:text-blue-900'
                  }`}
                >
                  Все {AISUN_BILLETES.length} билетов
                </button>
                {AISUN_BILLETES.map((b) => {
                  const isSelected = aisunFilter === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        stopSpeech();
                        setAisunFilter(b.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        isSelected
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-50 text-slate-700 hover:bg-sky-50 hover:text-blue-900'
                      }`}
                    >
                      {b.tabLabel}
                    </button>
                  );
                })}
              </div>

              {audioControlsBar}
            </div>

            {isAisunReferirovanie ? (
              <ReferirovaniePage
                speechRate={speechRate}
                selectedVoiceURI={browserVoiceURI}
              />
            ) : isAisunSubjuntivo ? (
              <SubjuntivoTrainerPage
                speechRate={speechRate}
                selectedVoiceURI={browserVoiceURI}
              />
            ) : isAisunPerifrasis ? (
              <PerifrasisPage
                speechRate={speechRate}
                selectedVoiceURI={browserVoiceURI}
              />
            ) : (
              visibleAisunBilletes.map((billete, idx) => (
                <div
                  key={billete.id}
                  className={idx > 0 ? 'border-t-2 border-sky-200/80 pt-12' : ''}
                >
                  <BilletePage
                    billete={billete}
                    masteredVocabIds={progress.masteredVocabIds}
                    vocabPosition="end"
                    showBilleteNumber
                    speechRate={speechRate}
                    selectedVoiceURI={effectiveVoiceURI}
                    onToggleMastered={handleToggleMastered}
                    onRecordQuestionResult={handleRecordQuestionResult}
                    onResetQuestions={handleResetQuestions}
                  />
                </div>
              ))
            )}
          </div>
        )}
      </main>

      <footer className="mt-14 border-t border-sky-200/70 bg-white/90">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-600 sm:px-6">
          <span className="font-semibold text-slate-800">{footerLabel}</span>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setProgress(resetStoredProgress())}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-700 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Сбросить отметки
            </button>

            <button
              type="button"
              onClick={() => {
                handleSelectTrack('tulya');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Открыть вкладку с солнышком"
              className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
                activeTrack === 'tulya'
                  ? 'border-amber-300 bg-amber-100 text-amber-600 shadow-xs'
                  : 'border-amber-200/80 bg-amber-50/50 text-amber-500 hover:border-amber-300 hover:bg-amber-100/80 hover:text-amber-600'
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
