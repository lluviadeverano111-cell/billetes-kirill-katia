export interface SpanishVoiceOption {
  voiceURI: string;
  name: string;
  lang: string;
  label: string;
  score: number;
}

export interface SpeakOptions {
  rate?: number;
  pitch?: number;
  voiceURI?: string;
  preferredLang?: 'es-ES' | 'es-AR' | 'es-MX';
  onStart?: () => void;
  onEnd?: () => void;
}

export interface SpeakParagraphsOptions extends SpeakOptions {
  pauseBetweenParagraphsMs?: number;
  onParagraphChange?: (paragraphId: number | null) => void;
}

let activePlaybackToken = 0;
let activeTimer: ReturnType<typeof setTimeout> | null = null;
let activeAudioEl: HTMLAudioElement | null = null;

function clearActiveTimer(): void {
  if (activeTimer !== null) {
    clearTimeout(activeTimer);
    activeTimer = null;
  }
}

export function registerActiveAudio(audio: HTMLAudioElement | null): void {
  if (activeAudioEl && activeAudioEl !== audio) {
    try {
      activeAudioEl.pause();
    } catch {
      // Ignore pause errors
    }
  }
  activeAudioEl = audio;
}

export function stopRecordedAudio(): void {
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
    } catch {
      // Ignore pause errors
    }
    activeAudioEl = null;
  }
}

function scoreSpanishVoice(
  voice: SpeechSynthesisVoice,
  preferredLang: 'es-ES' | 'es-AR' | 'es-MX' = 'es-ES'
): number {
  const name = voice.name.toLowerCase();
  const lang = voice.lang.toLowerCase();
  let score = 0;

  // High-quality neural / cloud / enhanced voices
  if (name.includes('natural') || name.includes('neural')) score += 60;
  if (name.includes('online')) score += 35;
  if (name.includes('enhanced') || name.includes('premium') || name.includes('siri')) score += 45;
  if (name.includes('google')) score += 40;

  // Warm, clear, natural Spanish female voices (great clarity and matches Tulya's 1st-person narrative)
  const preferredVoiceNames = [
    'elena',
    'elvira',
    'monica',
    'mónica',
    'paulina',
    'lucia',
    'lucía',
    'paloma',
    'dalia',
    'salome',
    'salomé',
    'sofia',
    'sofía',
    'conchita',
    'sabina',
    'marisol',
    'camila',
    'valentina',
    'helena',
    'laura',
  ];
  if (preferredVoiceNames.some((n) => name.includes(n))) {
    score += 24;
  }

  // Deprioritize robotic/compact legacy voices
  if (name.includes('compact') || name.includes('espeak') || name.includes('novelty')) {
    score -= 40;
  }

  // Accent preference match
  const pref = preferredLang.toLowerCase();
  if (lang === pref) {
    score += 20;
  } else if (lang === 'es-es' || lang === 'es-ar' || lang === 'es-mx' || lang === 'es-us' || lang === 'es-419') {
    score += 10;
  }

  if (voice.default) score += 3;

  return score;
}

function formatVoiceLabel(voice: SpeechSynthesisVoice): string {
  const cleanName = voice.name
    .replace(/Microsoft\s+/i, '')
    .replace(/\s+Online\s*\(Natural\)/i, ' (Natural)')
    .replace(/\s*-\s*Spanish.*$/i, '')
    .trim();

  const langTag = voice.lang.toUpperCase();
  return `${cleanName} · ${langTag}`;
}

export function getSpanishVoices(
  preferredLang: 'es-ES' | 'es-AR' | 'es-MX' = 'es-ES'
): SpanishVoiceOption[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }

  const voices = window.speechSynthesis.getVoices();
  return voices
    .filter((v) => v.lang.toLowerCase().startsWith('es'))
    .map((v) => ({
      voiceURI: v.voiceURI,
      name: v.name,
      lang: v.lang,
      label: formatVoiceLabel(v),
      score: scoreSpanishVoice(v, preferredLang),
    }))
    .sort((a, b) => b.score - a.score);
}

export function subscribeToVoices(callback: () => void): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return () => {};
  }
  const synth = window.speechSynthesis;
  const handler = () => callback();
  if (typeof synth.addEventListener === 'function') {
    synth.addEventListener('voiceschanged', handler);
    return () => synth.removeEventListener('voiceschanged', handler);
  }
  return () => {};
}

function resolveBestVoice(
  voiceURI?: string,
  preferredLang: 'es-ES' | 'es-AR' | 'es-MX' = 'es-ES'
): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (voiceURI) {
    const exact = voices.find((v) => v.voiceURI === voiceURI);
    if (exact) return exact;
  }

  const ranked = voices
    .filter((v) => v.lang.toLowerCase().startsWith('es'))
    .sort((a, b) => scoreSpanishVoice(b, preferredLang) - scoreSpanishVoice(a, preferredLang));

  return ranked[0] ?? null;
}

function splitIntoSpeechChunks(text: string): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= 160) return [cleaned];

  // Split by sentence boundaries first while keeping punctuation attached
  const sentences = cleaned.match(/[^.!?]+[.!?»"”]*\s*/g) ?? [cleaned];
  const chunks: string[] = [];

  for (const rawSentence of sentences) {
    const sentence = rawSentence.trim();
    if (!sentence) continue;

    if (sentence.length <= 180) {
      chunks.push(sentence);
      continue;
    }

    // Sub-split very long sentences on commas/colons/semicolons so Chrome never cuts off mid-utterance
    const parts = sentence.split(/(?<=[,;:])\s+/);
    let buffer = '';
    for (const part of parts) {
      if (buffer && buffer.length + part.length + 1 > 165) {
        chunks.push(buffer.trim());
        buffer = part;
      } else {
        buffer = buffer ? `${buffer} ${part}` : part;
      }
    }
    if (buffer.trim()) {
      chunks.push(buffer.trim());
    }
  }

  return chunks;
}

export function stopSpeech(): void {
  activePlaybackToken += 1;
  clearActiveTimer();
  stopRecordedAudio();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors
    }
  }
}

export function speakSpanish(
  text: string,
  rateOrOptions: number | SpeakOptions = 0.92,
  extraOptions?: SpeakOptions
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  const opts: SpeakOptions =
    typeof rateOrOptions === 'number'
      ? { ...extraOptions, rate: rateOrOptions }
      : { ...rateOrOptions };

  const rate = opts.rate ?? 0.92;
  const pitch = opts.pitch ?? 1.0;
  const preferredLang = opts.preferredLang ?? 'es-ES';

  stopSpeech();
  const token = activePlaybackToken;

  const chunks = splitIntoSpeechChunks(text);
  if (chunks.length === 0) {
    opts.onEnd?.();
    return;
  }

  const voice = resolveBestVoice(opts.voiceURI, preferredLang);
  let index = 0;
  let started = false;

  const speakNext = () => {
    if (token !== activePlaybackToken) return;
    if (index >= chunks.length) {
      opts.onEnd?.();
      return;
    }

    try {
      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      utterance.lang = voice?.lang ?? preferredLang;
      utterance.rate = rate;
      utterance.pitch = pitch;
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onstart = () => {
        if (token !== activePlaybackToken) return;
        if (!started) {
          started = true;
          opts.onStart?.();
        }
      };

      utterance.onend = () => {
        if (token !== activePlaybackToken) return;
        index += 1;
        if (index < chunks.length) {
          clearActiveTimer();
          activeTimer = setTimeout(speakNext, 90);
        } else {
          opts.onEnd?.();
        }
      };

      utterance.onerror = () => {
        if (token !== activePlaybackToken) return;
        opts.onEnd?.();
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      opts.onEnd?.();
    }
  };

  speakNext();
}

export function speakParagraphs(
  paragraphs: Array<{ id: number; es: string }>,
  options: SpeakParagraphsOptions = {}
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  const rate = options.rate ?? 0.9;
  const pitch = options.pitch ?? 1.0;
  const preferredLang = options.preferredLang ?? 'es-ES';
  const pauseMs = options.pauseBetweenParagraphsMs ?? 380;

  stopSpeech();
  const token = activePlaybackToken;

  if (paragraphs.length === 0) {
    options.onParagraphChange?.(null);
    options.onEnd?.();
    return;
  }

  const voice = resolveBestVoice(options.voiceURI, preferredLang);
  let pIdx = 0;

  const speakParagraphAt = () => {
    if (token !== activePlaybackToken) return;
    if (pIdx >= paragraphs.length) {
      options.onParagraphChange?.(null);
      options.onEnd?.();
      return;
    }

    const current = paragraphs[pIdx];
    const chunks = splitIntoSpeechChunks(current.es);
    if (chunks.length === 0) {
      pIdx += 1;
      speakParagraphAt();
      return;
    }

    options.onParagraphChange?.(current.id);
    if (pIdx === 0) {
      options.onStart?.();
    }

    let cIdx = 0;

    const speakChunk = () => {
      if (token !== activePlaybackToken) return;
      if (cIdx >= chunks.length) {
        pIdx += 1;
        clearActiveTimer();
        activeTimer = setTimeout(speakParagraphAt, pauseMs);
        return;
      }

      try {
        const utterance = new SpeechSynthesisUtterance(chunks[cIdx]);
        utterance.lang = voice?.lang ?? preferredLang;
        utterance.rate = rate;
        utterance.pitch = pitch;
        if (voice) {
          utterance.voice = voice;
        }

        utterance.onend = () => {
          if (token !== activePlaybackToken) return;
          cIdx += 1;
          if (cIdx < chunks.length) {
            clearActiveTimer();
            activeTimer = setTimeout(speakChunk, 110);
          } else {
            pIdx += 1;
            clearActiveTimer();
            activeTimer = setTimeout(speakParagraphAt, pauseMs);
          }
        };

        utterance.onerror = () => {
          if (token !== activePlaybackToken) return;
          options.onParagraphChange?.(null);
          options.onEnd?.();
        };

        window.speechSynthesis.speak(utterance);
      } catch {
        options.onParagraphChange?.(null);
        options.onEnd?.();
      }
    };

    speakChunk();
  };

  speakParagraphAt();
}

export function normalizeSpanish(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,;:!?¿¡«»"“”]/g, '')
    .replace(/\s+/g, ' ');
}
