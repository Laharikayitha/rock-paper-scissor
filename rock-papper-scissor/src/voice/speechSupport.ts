export type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

export interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}

export const normalizeVoicePhrase = (phrase: string): string => {
  const normalized = phrase.trim().toLowerCase();

  return normalized.replace(/[^a-z0-9']+/g, ' ').trim();
};

export const supportedVoicePhrases = ['start the game', 'start game', "let's play"];

export const speechSupport = {
  isSupported: () => {
    if (typeof window === 'undefined') {
      return false;
    }

    return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
  },
  getRecognitionCtor: () => {
    if (typeof window === 'undefined') {
      return null;
    }

    return (window as Window & {
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
      SpeechRecognition?: new () => SpeechRecognitionLike;
    }).webkitSpeechRecognition ?? (window as Window & { SpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition ?? null;
  },
};
