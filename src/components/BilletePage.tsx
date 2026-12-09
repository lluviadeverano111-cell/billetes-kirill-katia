import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Volume2,
  Square,
  Pause,
  Languages,
  Check,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  X,
} from 'lucide-react';
import {
  type BilleteData,
  type TextParagraph,
  type VocabItem,
  type WordGlossaryEntry,
} from '../data/billetes';
import {
  registerActiveAudio,
  speakParagraphs,
  speakSpanish,
  stopRecordedAudio,
  stopSpeech,
} from '../utils/speech';
import { VocabIllustration } from './VocabIllustration';
import { FillBlankExercise } from './exercises/FillBlankExercise';
import { SentenceBuilderExercise } from './exercises/SentenceBuilderExercise';
import { MatchingExercise } from './exercises/MatchingExercise';
import { SentenceHalvesExercise } from './exercises/SentenceHalvesExercise';
import { QuestionsSection } from './QuestionsSection';

export const RECORDED_VOICE_URI = '__recorded__';

interface BilletePageProps {
  billete: BilleteData;
  masteredVocabIds: string[];
  vocabPosition?: 'after-text' | 'end';
  showBilleteNumber?: boolean;
  speechRate: number;
  selectedVoiceURI: string;
  onToggleMastered: (vocabId: string) => void;
  onRecordQuestionResult: (questionId: string, isCorrect: boolean) => void;
  onResetQuestions: () => void;
}

interface SelectedWordInfo {
  key: string;
  paragraphId: number;
  es: string;
  ru: string;
  note: string;
  example: string;
  linkedVocabId?: string;
}

function resolvePublicAsset(relativePath: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = relativePath.startsWith('/') ? relativePath.slice(1) : relativePath;
  return `${normalizedBase}${normalizedPath}`;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function lookupWordGlossary(
  wordGlossary: Record<string, WordGlossaryEntry>,
  rawWord: string
): WordGlossaryEntry | undefined {
  const lower = rawWord.toLowerCase();
  if (wordGlossary[lower]) return wordGlossary[lower];
  const normalized = lower.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return wordGlossary[normalized];
}

function renderParagraphContent(
  paragraph: TextParagraph,
  selectedVocabId: string | null,
  selectedWordKey: string | null,
  wordGlossary: Record<string, WordGlossaryEntry> | undefined,
  onSelectVocab: (id: string, paragraphId: number) => void,
  onSelectWord: (info: {
    key: string;
    word: string;
    paragraph: TextParagraph;
    entry: WordGlossaryEntry;
    linkedVocabId?: string;
  }) => void
): ReactNode[] {
  const { es, highlights } = paragraph;
  const matches: Array<{ start: number; end: number; vocabId: string; phrase: string }> = [];
  const lowerEs = es.toLowerCase();

  const isLetter = (ch: string | undefined) => Boolean(ch && /\p{L}/u.test(ch));

  for (const h of highlights) {
    const target = h.phrase.toLowerCase();
    let searchFrom = 0;
    while (searchFrom < lowerEs.length) {
      const idx = lowerEs.indexOf(target, searchFrom);
      if (idx === -1) break;
      const end = idx + target.length;
      const prevOk = !isLetter(es[idx - 1]);
      const nextOk = !isLetter(es[end]);
      const overlaps = matches.some((m) => !(end <= m.start || idx >= m.end));
      if (prevOk && nextOk && !overlaps) {
        matches.push({ start: idx, end, vocabId: h.vocabId, phrase: es.slice(idx, end) });
        break;
      }
      searchFrom = idx + 1;
    }
  }
  matches.sort((a, b) => a.start - b.start);

  if (wordGlossary) {
    const nodes: ReactNode[] = [];
    const wordRegex = /\p{L}+/gu;
    let cursor = 0;
    let tokenIdx = 0;
    let match: RegExpExecArray | null;

    while ((match = wordRegex.exec(es)) !== null) {
      const word = match[0];
      const start = match.index;
      const end = start + word.length;

      if (start > cursor) {
        nodes.push(<span key={`sep-${tokenIdx}`}>{es.slice(cursor, start)}</span>);
      }

      const entry = lookupWordGlossary(wordGlossary, word);
      const enclosingHighlight = matches.find((m) => start >= m.start && end <= m.end);
      const wordKey = `${paragraph.id}-${start}-${word.toLowerCase()}`;
      const isSelected = selectedWordKey === wordKey;
      const isInHighlight = Boolean(enclosingHighlight);

      if (entry) {
        nodes.push(
          <button
            key={`w-${wordKey}`}
            type="button"
            onClick={() =>
              onSelectWord({
                key: wordKey,
                word,
                paragraph,
                entry,
                linkedVocabId: enclosingHighlight?.vocabId,
              })
            }
            className={`inline cursor-pointer rounded px-0.5 py-0.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
              isSelected
                ? 'bg-amber-200/90 text-amber-950 font-semibold underline decoration-amber-500 decoration-2 underline-offset-4'
                : isInHighlight
                  ? 'bg-sky-50/90 text-blue-950 underline decoration-sky-400/90 decoration-2 underline-offset-4 hover:bg-amber-100 hover:decoration-amber-500'
                  : 'hover:bg-amber-100/80 hover:text-amber-950 hover:underline hover:decoration-amber-400 hover:underline-offset-4'
            }`}
          >
            {word}
          </button>
        );
      } else {
        nodes.push(<span key={`raw-${tokenIdx}`}>{word}</span>);
      }

      cursor = end;
      tokenIdx += 1;
    }

    if (cursor < es.length) {
      nodes.push(<span key="tail">{es.slice(cursor)}</span>);
    }
    return nodes;
  }

  const nodes: ReactNode[] = [];
  let cursor = 0;

  matches.forEach((m, idx) => {
    if (m.start > cursor) {
      nodes.push(<span key={`t-${idx}`}>{es.slice(cursor, m.start)}</span>);
    }
    const isSelected = selectedVocabId === m.vocabId;
    nodes.push(
      <button
        key={`h-${idx}-${m.vocabId}`}
        type="button"
        onClick={() => onSelectVocab(m.vocabId, paragraph.id)}
        className={`inline cursor-pointer rounded-md px-1 py-0.5 text-left transition-colors underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-blue-600 ${
          isSelected
            ? 'bg-amber-100 text-amber-950 decoration-amber-500 font-semibold'
            : 'bg-sky-50/80 text-blue-950 decoration-sky-400 hover:bg-amber-50 hover:decoration-amber-400'
        }`}
      >
        {m.phrase}
      </button>
    );
    cursor = m.end;
  });

  if (cursor < es.length) {
    nodes.push(<span key="tail">{es.slice(cursor)}</span>);
  }
  return nodes;
}

export function BilletePage({
  billete,
  masteredVocabIds,
  vocabPosition = 'after-text',
  showBilleteNumber = false,
  speechRate,
  selectedVoiceURI,
  onToggleMastered,
  onRecordQuestionResult,
  onResetQuestions,
}: BilletePageProps) {
  // Word popup cards stay hidden until the student clicks a word in the text
  const [selectedVocabId, setSelectedVocabId] = useState<string | null>(null);
  const [selectedVocabParagraphId, setSelectedVocabParagraphId] = useState<number | null>(null);
  const [selectedWord, setSelectedWord] = useState<SelectedWordInfo | null>(null);
  const [showTranslations, setShowTranslations] = useState(false);
  const [showExercises, setShowExercises] = useState(false);

  // Studio recorded audio player state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const paraAudioRef = useRef<HTMLAudioElement | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

  // Fallback speech synthesis state
  const [isReadingAll, setIsReadingAll] = useState(false);
  const [playingParagraphId, setPlayingParagraphId] = useState<number | null>(null);

  const useRecordedVoice = Boolean(billete.audioUrl) && selectedVoiceURI === RECORDED_VOICE_URI;
  const resolvedAudioSrc = billete.audioUrl ? resolvePublicAsset(billete.audioUrl) : '';
  const browserVoiceURI =
    selectedVoiceURI && selectedVoiceURI !== RECORDED_VOICE_URI ? selectedVoiceURI : undefined;

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (paraAudioRef.current) {
        paraAudioRef.current.pause();
      }
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speechRate;
    }
    if (paraAudioRef.current) {
      paraAudioRef.current.playbackRate = speechRate;
    }
  }, [speechRate]);

  const handleStopAudio = () => {
    stopSpeech();
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (paraAudioRef.current) {
      paraAudioRef.current.pause();
      paraAudioRef.current = null;
    }
    setIsAudioPlaying(false);
    setIsReadingAll(false);
    setPlayingParagraphId(null);
  };

  const handleSpeakPhrase = (phrase: string) => {
    setIsReadingAll(false);
    setPlayingParagraphId(null);
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsAudioPlaying(false);
    }
    if (paraAudioRef.current) {
      paraAudioRef.current.pause();
      paraAudioRef.current = null;
    }
    speakSpanish(phrase, {
      rate: Math.min(1, speechRate + 0.04),
      voiceURI: browserVoiceURI,
    });
  };

  const handleToggleReadFullText = () => {
    if (useRecordedVoice) {
      const audio = audioRef.current;
      if (!audio) return;

      if (isAudioPlaying) {
        audio.pause();
        setIsAudioPlaying(false);
        return;
      }

      stopSpeech();
      if (paraAudioRef.current) {
        paraAudioRef.current.pause();
        paraAudioRef.current = null;
      }
      setIsReadingAll(false);
      setPlayingParagraphId(null);

      audio.playbackRate = speechRate;
      registerActiveAudio(audio);
      audio
        .play()
        .then(() => setIsAudioPlaying(true))
        .catch(() => setIsAudioPlaying(false));
      return;
    }

    if (isReadingAll) {
      handleStopAudio();
      return;
    }

    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsAudioPlaying(false);
    }
    setIsReadingAll(true);
    speakParagraphs(billete.paragraphs, {
      rate: speechRate,
      voiceURI: browserVoiceURI,
      onParagraphChange: (pId) => setPlayingParagraphId(pId),
      onEnd: () => {
        setIsReadingAll(false);
        setPlayingParagraphId(null);
      },
    });
  };

  const handleToggleReadParagraph = (paragraph: TextParagraph) => {
    if (playingParagraphId === paragraph.id && !isReadingAll) {
      handleStopAudio();
      return;
    }

    const paraAudioPath = billete.paragraphAudioUrls?.[paragraph.id];
    if (useRecordedVoice && paraAudioPath) {
      handleStopAudio();
      const clip = new Audio(resolvePublicAsset(paraAudioPath));
      clip.playbackRate = speechRate;
      paraAudioRef.current = clip;
      registerActiveAudio(clip);
      setPlayingParagraphId(paragraph.id);

      clip.onended = () => {
        if (paraAudioRef.current === clip) {
          paraAudioRef.current = null;
          setPlayingParagraphId(null);
        }
      };
      clip.onpause = () => {
        if (paraAudioRef.current === clip && clip.currentTime < (clip.duration || 1)) {
          setPlayingParagraphId(null);
        }
      };
      clip.play().catch(() => {
        paraAudioRef.current = null;
        setPlayingParagraphId(null);
      });
      return;
    }

    stopRecordedAudio();
    setIsAudioPlaying(false);
    setIsReadingAll(false);
    setPlayingParagraphId(paragraph.id);
    speakSpanish(paragraph.es, {
      rate: speechRate,
      voiceURI: browserVoiceURI,
      onEnd: () => {
        setPlayingParagraphId((prev) => (prev === paragraph.id ? null : prev));
      },
    });
  };

  // Flashcard state
  const [vocabView, setVocabView] = useState<'cards' | 'list'>('cards');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const selectedVocab: VocabItem | undefined = selectedVocabId
    ? billete.vocabulary.find((v) => v.id === selectedVocabId)
    : undefined;
  const linkedWordVocab: VocabItem | undefined = selectedWord?.linkedVocabId
    ? billete.vocabulary.find((v) => v.id === selectedWord.linkedVocabId)
    : undefined;
  const isSelectedMastered = selectedVocab
    ? masteredVocabIds.includes(selectedVocab.id)
    : false;

  const safeCardIdx = billete.vocabulary.length > 0 ? cardIndex % billete.vocabulary.length : 0;
  const activeCard = billete.vocabulary[safeCardIdx];
  const isCardMastered = activeCard ? masteredVocabIds.includes(activeCard.id) : false;

  const hasAnyTranslations = billete.paragraphs.some((p) => Boolean(p.ru));
  const secId = (suffix: string) => `${billete.id}-${suffix}`;
  const isMainPlaying = useRecordedVoice ? isAudioPlaying : isReadingAll;

  const vocabSection =
    billete.vocabulary.length > 0 ? (
      <section id={secId('sec-vocab')} className="scroll-mt-24 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-amber-200/80 pb-3.5">
          <h2 className="font-serif text-2xl sm:text-[28px] font-semibold text-slate-900">
            {vocabPosition === 'end' ? 'Карточки выделенных слов' : 'Словарь и карточки'}
          </h2>

          <div className="inline-flex items-center gap-1 rounded-xl bg-amber-100/80 p-1">
            <button
              type="button"
              onClick={() => setVocabView('cards')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                vocabView === 'cards'
                  ? 'bg-white text-amber-950 shadow-xs'
                  : 'text-amber-900/75 hover:text-amber-950'
              }`}
            >
              Карточки
            </button>
            <button
              type="button"
              onClick={() => setVocabView('list')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                vocabView === 'list'
                  ? 'bg-white text-amber-950 shadow-xs'
                  : 'text-amber-900/75 hover:text-amber-950'
              }`}
            >
              Список слов
            </button>
          </div>
        </div>

        {vocabView === 'cards' && activeCard ? (
          <div className="space-y-4">
            <div
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              className="cursor-pointer overflow-hidden rounded-2xl border border-amber-200/90 bg-gradient-to-br from-white via-amber-50/35 to-sky-50/40 p-6 md:p-7 shadow-xs transition-all hover:border-amber-400 focus-visible:outline-2 focus-visible:outline-amber-500"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 items-center">
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-amber-200/80 bg-white sm:col-span-5">
                  <VocabIllustration id={activeCard.illustration} alt={activeCard.imageAlt} />
                </div>

                <div className="flex flex-col justify-between space-y-5 sm:col-span-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-amber-800">
                      {flipped ? 'Перевод' : 'Español'}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSpeakPhrase(activeCard.es);
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-sky-50 whitespace-nowrap"
                    >
                      <Volume2 className="h-3.5 w-3.5 text-blue-600" />
                      Озвучить
                    </button>
                  </div>

                  <div className="min-h-[104px] flex flex-col justify-center">
                    {!flipped ? (
                      <p className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 leading-snug">
                        {activeCard.es}
                      </p>
                    ) : (
                      <div className="space-y-1.5">
                        <p className="text-xl sm:text-2xl font-semibold text-blue-800">
                          {activeCard.ru}
                        </p>
                        <p className="text-sm text-slate-600">{activeCard.note}</p>
                        <p className="pt-1 text-xs sm:text-sm italic text-slate-700">
                          «{activeCard.example}»
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-medium text-amber-800/80">
                    <RotateCw className="h-3.5 w-3.5" />
                    {flipped ? 'Показать слово' : 'Перевернуть'}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCardIndex(
                      (prev) => (prev - 1 + billete.vocabulary.length) % billete.vocabulary.length
                    );
                    setFlipped(false);
                  }}
                  aria-label="Предыдущая карточка"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-white text-amber-900 hover:bg-amber-50 transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCardIndex((prev) => (prev + 1) % billete.vocabulary.length);
                    setFlipped(false);
                  }}
                  aria-label="Следующая карточка"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-white text-amber-900 hover:bg-amber-50 transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onToggleMastered(activeCard.id);
                  if (!isCardMastered) {
                    setCardIndex((prev) => (prev + 1) % billete.vocabulary.length);
                    setFlipped(false);
                  }
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  isCardMastered
                    ? 'border border-emerald-300 bg-emerald-50 text-emerald-900'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                <Check className="h-4 w-4" />
                {isCardMastered ? 'Выучено' : 'Знаю'}
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-amber-200/90 bg-white shadow-xs">
            <div className="divide-y divide-amber-100/80">
              {billete.vocabulary.map((item) => {
                const mastered = masteredVocabIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 hover:bg-amber-50/40 transition-colors"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3.5">
                      <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-amber-200/70 bg-white">
                        <VocabIllustration id={item.illustration} alt={item.imageAlt} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-900">{item.es}</p>
                        <p className="text-sm font-medium text-blue-800">{item.ru}</p>
                        <p className="mt-0.5 text-xs text-slate-500">{item.note}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSpeakPhrase(item.es)}
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-200 bg-sky-50/70 text-blue-700 hover:bg-sky-100"
                        aria-label={`Озвучить ${item.es}`}
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleMastered(item.id)}
                        className={`inline-flex h-9 items-center gap-1 rounded-xl border px-3 text-xs font-semibold whitespace-nowrap ${
                          mastered
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                        {mastered ? 'Знаю' : 'Учу'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    ) : null;

  return (
    <div id={`billete-root-${billete.id}`} className="scroll-mt-24 space-y-6">
      {/* Hidden HTML5 audio element for studio MP3 playback */}
      {billete.audioUrl && (
        <audio
          ref={audioRef}
          src={resolvedAudioSrc}
          preload="none"
          onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration || 0)}
          onTimeUpdate={(e) => setAudioCurrentTime(e.currentTarget.currentTime || 0)}
          onPlay={() => setIsAudioPlaying(true)}
          onPause={() => setIsAudioPlaying(false)}
          onEnded={() => {
            setIsAudioPlaying(false);
            setAudioCurrentTime(0);
          }}
        />
      )}

      {/* Minimal Header: Билет -> Название -> Перевод + маленькая кнопка «Озвучить текст» */}
      <header className="space-y-1.5">
        {showBilleteNumber && (
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
            Билет {billete.number}
          </p>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
          {billete.titleEs}
        </h1>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
          <p className="max-w-2xl text-base leading-relaxed text-slate-600">
            {billete.subtitleRu}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {hasAnyTranslations && (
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
            )}

            <button
              type="button"
              onClick={handleToggleReadFullText}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                isMainPlaying
                  ? 'bg-amber-600 text-white hover:bg-amber-700'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isMainPlaying ? (
                useRecordedVoice ? (
                  <>
                    <Pause className="h-3.5 w-3.5 fill-current" />
                    Пауза
                    {audioDuration > 0 && (
                      <span className="font-mono text-[11px] opacity-90 tabular-nums">
                        {formatTime(audioCurrentTime)} / {formatTime(audioDuration)}
                      </span>
                    )}
                  </>
                ) : (
                  <>
                    <Square className="h-3 w-3 fill-current" />
                    Остановить
                  </>
                )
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

      {/* Main Layout: Text + Cultural Photos + Toggle + Exercises on left; popup word card on right ONLY when clicked */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        <div className="space-y-6 lg:col-span-8">
          {/* TEXT */}
          <section id={secId('sec-text')} className="scroll-mt-24 space-y-5">
            <article className="rounded-2xl border border-sky-200/90 bg-white p-6 md:p-8 shadow-xs space-y-4">
              {billete.paragraphs.map((paragraph) => {
                const isParagraphPlaying = playingParagraphId === paragraph.id;
                const hasMobileSelectedWord =
                  selectedWord && selectedWord.paragraphId === paragraph.id;
                const hasMobileSelectedVocab =
                  !selectedWord && selectedVocab && selectedVocabParagraphId === paragraph.id;

                return (
                  <div
                    key={paragraph.id}
                    className={`space-y-2 rounded-xl border-b border-sky-100/80 pb-5 last:border-b-0 last:pb-0 transition-colors ${
                      isParagraphPlaying
                        ? 'bg-sky-50/70 -mx-3 px-3 py-3 ring-1 ring-sky-200/90'
                        : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-1 inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-semibold tabular-nums transition-colors ${
                            isParagraphPlaying
                              ? 'bg-blue-600 text-white'
                              : 'bg-sky-100 text-blue-800'
                          }`}
                        >
                          {String(paragraph.id).padStart(2, '0')}
                        </span>
                        <p className="text-base sm:text-[17px] leading-[1.8] text-slate-900">
                          {renderParagraphContent(
                            paragraph,
                            selectedWord ? null : selectedVocabId,
                            selectedWord?.key ?? null,
                            billete.wordGlossary,
                            (id, pId) => {
                              setSelectedWord(null);
                              setSelectedVocabId(id);
                              setSelectedVocabParagraphId(pId);
                              const found = billete.vocabulary.find((v) => v.id === id);
                              if (found) handleSpeakPhrase(found.es);
                            },
                            ({ key, word, paragraph: para, entry, linkedVocabId }) => {
                              setSelectedWord({
                                key,
                                paragraphId: para.id,
                                es: word,
                                ru: entry.ru,
                                note: entry.note ?? '',
                                example: para.es,
                                linkedVocabId,
                              });
                              if (linkedVocabId) {
                                setSelectedVocabId(linkedVocabId);
                                setSelectedVocabParagraphId(para.id);
                              }
                              handleSpeakPhrase(word);
                            }
                          )}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggleReadParagraph(paragraph)}
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isParagraphPlaying
                            ? 'border-blue-500 bg-blue-600 text-white hover:bg-blue-700'
                            : 'border-sky-100 bg-sky-50/70 text-blue-700 hover:bg-sky-100'
                        }`}
                        aria-label={
                          isParagraphPlaying
                            ? `Остановить абзац ${paragraph.id}`
                            : `Прослушать абзац ${paragraph.id}`
                        }
                      >
                        {isParagraphPlaying ? (
                          <Square className="h-3.5 w-3.5 fill-current" />
                        ) : (
                          <Volume2 className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    {/* Mobile popup card when tapping a word in full-word mode */}
                    {hasMobileSelectedWord && selectedWord && (
                      <div className="ml-10 mt-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 lg:hidden">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="font-serif text-lg font-semibold text-slate-900">
                              {selectedWord.es}
                            </span>
                            <span className="text-sm font-semibold text-blue-800">
                              — {selectedWord.ru}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleSpeakPhrase(selectedWord.es)}
                              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-xs font-semibold text-blue-800"
                            >
                              <Volume2 className="h-3.5 w-3.5 text-blue-600" />
                              Звук
                            </button>
                            <button
                              type="button"
                              onClick={() => setSelectedWord(null)}
                              aria-label="Закрыть карточку"
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-amber-100"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                        {selectedWord.note && (
                          <p className="mt-1 text-xs text-slate-600">{selectedWord.note}</p>
                        )}
                        {linkedWordVocab && (
                          <div className="mt-2 flex items-center justify-between gap-2 border-t border-amber-200/80 pt-2">
                            <p className="text-xs text-slate-700">
                              <span className="font-semibold text-blue-900">
                                {linkedWordVocab.es}
                              </span>{' '}
                              — {linkedWordVocab.ru}
                            </p>
                            <button
                              type="button"
                              onClick={() => handleSpeakPhrase(linkedWordVocab.es)}
                              className="shrink-0 text-xs font-semibold text-blue-700 hover:underline"
                            >
                              Фраза
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Mobile popup card with illustration when tapping a highlighted word */}
                    {hasMobileSelectedVocab && selectedVocab && (
                      <div className="ml-10 mt-2 overflow-hidden rounded-2xl border border-amber-200/90 bg-gradient-to-br from-amber-50/50 via-white to-sky-50/50 p-4 shadow-xs lg:hidden">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                          <div className="h-28 w-full overflow-hidden rounded-xl border border-amber-200/70 bg-white sm:h-24 sm:w-32 sm:shrink-0">
                            <VocabIllustration
                              id={selectedVocab.illustration}
                              alt={selectedVocab.imageAlt}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-serif text-xl font-semibold text-slate-900">
                                {selectedVocab.es}
                              </p>
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleSpeakPhrase(selectedVocab.es)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-xs font-semibold text-blue-800"
                                >
                                  <Volume2 className="h-3.5 w-3.5 text-blue-600" />
                                  Звук
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedVocabId(null);
                                    setSelectedVocabParagraphId(null);
                                  }}
                                  aria-label="Закрыть карточку"
                                  className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-amber-100"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                            <p className="mt-1 text-sm font-semibold text-blue-800">
                              {selectedVocab.ru}
                            </p>
                            <p className="mt-1 text-xs text-slate-600">{selectedVocab.note}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {showTranslations && paragraph.ru && (
                      <p className="pl-10 text-sm leading-relaxed text-slate-500">{paragraph.ru}</p>
                    )}
                  </div>
                );
              })}
            </article>

            {/* Real Cultural & Landmark Photos (normal generous size) */}
            {billete.photoGallery && billete.photoGallery.length > 0 && (
              <div
                aria-label="Фотографии мест и праздников из билета"
                className={
                  billete.photoGallery.length === 1
                    ? 'max-w-xl'
                    : 'grid grid-cols-1 gap-5 sm:grid-cols-2'
                }
              >
                {billete.photoGallery.map((photo) => (
                  <figure
                    key={photo.title}
                    className="overflow-hidden rounded-2xl border border-sky-200/85 bg-white shadow-xs"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-200">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="px-4 py-3">
                      <p className="font-serif text-base font-semibold text-slate-900 leading-snug">
                        {photo.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 leading-snug">{photo.subtitle}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </section>

          {/* Toggle button to open/close exercises for this billete */}
          <div>
            <button
              type="button"
              onClick={() => setShowExercises((prev) => !prev)}
              aria-expanded={showExercises}
              className={`inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors shadow-xs ${
                showExercises
                  ? 'border-sky-300 bg-sky-50 text-blue-900 hover:bg-sky-100'
                  : 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {showExercises ? (
                <>
                  <span>Скрыть задания к билету</span>
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  <span>Открыть задания к билету</span>
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>

          {showExercises && (
            <div className="space-y-12 pt-4">
              {/* VOCABULARY BEFORE EXERCISES (Kirill & Katya / Tulya) */}
              {vocabPosition === 'after-text' && vocabSection}

              {/* EXERCISE 1: FILL IN THE BLANK */}
              <FillBlankExercise sectionId={secId('ex-blanks')} items={billete.fillBlanks} />

              {/* EXERCISE 2: SENTENCE BUILDER */}
              <SentenceBuilderExercise
                sectionId={secId('ex-sentences')}
                items={billete.sentenceBuilders}
              />

              {/* EXERCISE 3: MATCHING WORDS */}
              <MatchingExercise sectionId={secId('ex-matching')} rounds={billete.matchingRounds} />

              {/* EXERCISE 4: MATCHING SENTENCE HALVES */}
              <SentenceHalvesExercise
                sectionId={secId('ex-halves')}
                rounds={billete.sentenceHalvesRounds}
              />

              {/* QUESTIONS SECTION */}
              <QuestionsSection
                sectionId={secId('sec-questions')}
                questions={billete.questions}
                onRecordQuestionResult={onRecordQuestionResult}
                onResetQuestions={onResetQuestions}
              />

              {/* VOCABULARY AT THE END (Aisun) */}
              {vocabPosition === 'end' && vocabSection}
            </div>
          )}
        </div>

        {/* Right Sticky Word Card (Desktop — appears only when a word is clicked) */}
        <aside className="hidden lg:block lg:sticky lg:top-24 lg:col-span-4">
          {selectedWord ? (
            <div className="overflow-hidden rounded-2xl border border-amber-300/90 bg-white shadow-xs">
              <div className="aspect-[4/3] w-full overflow-hidden bg-sky-50">
                <VocabIllustration
                  id={linkedWordVocab?.illustration ?? billete.heroIllustration ?? 'ceramica-taller'}
                  alt={selectedWord.es}
                />
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-slate-900 leading-snug">
                      {selectedWord.es}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-blue-700">{selectedWord.ru}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleSpeakPhrase(selectedWord.es)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-blue-700 hover:bg-sky-100 transition-colors"
                      aria-label={`Озвучить ${selectedWord.es}`}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedWord(null)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 transition-colors"
                      aria-label="Закрыть карточку"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {selectedWord.note && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {selectedWord.note}
                  </p>
                )}

                {linkedWordVocab && (
                  <div className="mt-3.5 rounded-xl border border-sky-200/80 bg-sky-50/70 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wide text-sky-800">
                        В выражении
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSpeakPhrase(linkedWordVocab.es)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        Озвучить фразу
                      </button>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {linkedWordVocab.es}
                    </p>
                    <p className="text-xs font-medium text-blue-800">{linkedWordVocab.ru}</p>
                  </div>
                )}

                <p className="mt-3.5 border-t border-sky-100 pt-3 text-xs italic text-slate-600">
                  «{selectedWord.example}»
                </p>
              </div>
            </div>
          ) : selectedVocab ? (
            <div className="overflow-hidden rounded-2xl border border-sky-200/90 bg-white shadow-xs">
              <div className="aspect-[4/3] w-full overflow-hidden bg-sky-50">
                <VocabIllustration id={selectedVocab.illustration} alt={selectedVocab.imageAlt} />
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-slate-900 leading-snug">
                      {selectedVocab.es}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-blue-700">{selectedVocab.ru}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleSpeakPhrase(selectedVocab.es)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-blue-700 hover:bg-sky-100 transition-colors"
                      aria-label={`Озвучить ${selectedVocab.es}`}
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedVocabId(null);
                        setSelectedVocabParagraphId(null);
                      }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 transition-colors"
                      aria-label="Закрыть карточку"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {selectedVocab.note}
                </p>
                <p className="mt-3.5 border-t border-sky-100 pt-3 text-xs italic text-slate-600">
                  «{selectedVocab.example}»
                </p>

                <button
                  type="button"
                  onClick={() => onToggleMastered(selectedVocab.id)}
                  className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isSelectedMastered
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-sky-200 bg-sky-50/70 text-blue-900 hover:bg-sky-100'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" />
                  {isSelectedMastered ? 'Выучено' : 'Отметить выученным'}
                </button>
              </div>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
