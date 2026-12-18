import { useState } from 'react';
import {
  SUBJUNTIVO_CARD_DECKS,
  SUBJUNTIVO_TEXTS,
  SUBJUNTIVO_THEORY,
  type SubjuntivoStageId,
} from '../../data/subjuntivoTrainer';
import { SubjuntivoTheoryDrawer } from './SubjuntivoTheoryDrawer';
import { SubjuntivoTextFinder } from './SubjuntivoTextFinder';
import { VerbComparisonCards } from './VerbComparisonCards';

interface SubjuntivoTrainerPageProps {
  speechRate: number;
  selectedVoiceURI?: string;
}

type StageFilter = 'all' | SubjuntivoStageId;

const STAGE_TABS: Array<{ id: StageFilter; label: string }> = [
  { id: 'all', label: 'Все 4 этапа по порядку' },
  { id: 'presente', label: '1. Presente' },
  { id: 'pasado', label: '2. Прошедшее' },
  { id: 'futuro', label: '3. Futuro' },
  { id: 'mix', label: '4. Финальный микс' },
];

export function SubjuntivoTrainerPage({
  speechRate,
  selectedVoiceURI,
}: SubjuntivoTrainerPageProps) {
  const [stageFilter, setStageFilter] = useState<StageFilter>('all');

  const showStage = (id: SubjuntivoStageId) => stageFilter === 'all' || stageFilter === id;

  return (
    <div id="aisun-subjuntivo-root" className="space-y-10">
      <header className="space-y-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-blue-700">
            Тренажёр к экзамену <span aria-hidden="true">·</span> от простого к сложному
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
            Subjuntivo: карточки и поиск в тексте
          </h1>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-600">
            На каждом этапе сначала потренируйте глаз на карточках-сравнениях, а затем найдите и
            подчеркните формы Subjuntivo в тексте. Теория спрятана под кнопкой «Открыть теорию».
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Этапы тренажёра Subjuntivo"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-sky-200/80 bg-white/95 p-1.5 shadow-xs"
        >
          {STAGE_TABS.map((tab) => {
            const active = stageFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStageFilter(tab.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-sky-50 hover:text-blue-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* ЭТАП 1: Presente de Subjuntivo — теория -> карточки -> текст */}
      {showStage('presente') && (
        <div className="space-y-6">
          <SubjuntivoTheoryDrawer
            theory={SUBJUNTIVO_THEORY.presente}
            buttonLabel="Открыть теорию · Presente de Subjuntivo"
          />
          <VerbComparisonCards
            deck={SUBJUNTIVO_CARD_DECKS.presente}
            speechRate={speechRate}
            selectedVoiceURI={selectedVoiceURI}
          />
          <SubjuntivoTextFinder
            exercise={SUBJUNTIVO_TEXTS.presente}
            speechRate={speechRate}
            selectedVoiceURI={selectedVoiceURI}
          />
        </div>
      )}

      {/* ЭТАП 2: Прошедшие времена Subjuntivo — теория -> карточки -> текст */}
      {showStage('pasado') && (
        <div className={stageFilter === 'all' ? 'space-y-6 border-t-2 border-sky-200/80 pt-10' : 'space-y-6'}>
          <SubjuntivoTheoryDrawer
            theory={SUBJUNTIVO_THEORY.pasado}
            buttonLabel="Открыть теорию · Прошедшие времена Subjuntivo"
          />
          <VerbComparisonCards
            deck={SUBJUNTIVO_CARD_DECKS.pasado}
            speechRate={speechRate}
            selectedVoiceURI={selectedVoiceURI}
          />
          <SubjuntivoTextFinder
            exercise={SUBJUNTIVO_TEXTS.pasado}
            speechRate={speechRate}
            selectedVoiceURI={selectedVoiceURI}
          />
        </div>
      )}

      {/* ЭТАП 3: Futuro de Subjuntivo — теория -> карточки -> текст */}
      {showStage('futuro') && (
        <div className={stageFilter === 'all' ? 'space-y-6 border-t-2 border-sky-200/80 pt-10' : 'space-y-6'}>
          <SubjuntivoTheoryDrawer
            theory={SUBJUNTIVO_THEORY.futuro}
            buttonLabel="Открыть теорию · Futuro de Subjuntivo"
          />
          <VerbComparisonCards
            deck={SUBJUNTIVO_CARD_DECKS.futuro}
            speechRate={speechRate}
            selectedVoiceURI={selectedVoiceURI}
          />
          <SubjuntivoTextFinder
            exercise={SUBJUNTIVO_TEXTS.futuro}
            speechRate={speechRate}
            selectedVoiceURI={selectedVoiceURI}
          />
        </div>
      )}

      {/* ЭТАП 4: Финальный микс — шпаргалка -> сложные карточки -> итоговый текст */}
      {showStage('mix') && (
        <div className={stageFilter === 'all' ? 'space-y-6 border-t-2 border-sky-200/80 pt-10' : 'space-y-6'}>
          <SubjuntivoTheoryDrawer
            theory={SUBJUNTIVO_THEORY.mix}
            buttonLabel="Открыть теорию · Все виды Subjuntivo"
          />
          <VerbComparisonCards
            deck={SUBJUNTIVO_CARD_DECKS.mix}
            speechRate={speechRate}
            selectedVoiceURI={selectedVoiceURI}
          />
          <SubjuntivoTextFinder
            exercise={SUBJUNTIVO_TEXTS.mix}
            speechRate={speechRate}
            selectedVoiceURI={selectedVoiceURI}
          />
        </div>
      )}
    </div>
  );
}
