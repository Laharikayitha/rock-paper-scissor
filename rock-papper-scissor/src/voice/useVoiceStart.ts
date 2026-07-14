import { useCallback, useEffect, useRef, useState } from 'react';
import { normalizeVoicePhrase, speechSupport, supportedVoicePhrases, type SpeechRecognitionLike } from './speechSupport';

export interface UseVoiceStartResult {
  isListening: boolean;
  status: 'idle' | 'listening' | 'unsupported' | 'error';
  transcript: string;
  startListening: () => void;
  stopListening: () => void;
}

export const useVoiceStart = (onPhraseMatch?: (phrase: string) => void): UseVoiceStartResult => {
  const [isListening, setIsListening] = useState(false);
  const [status, setStatus] = useState<UseVoiceStartResult['status']>('idle');
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  const startListening = useCallback(() => {
    const RecognitionCtor = speechSupport.getRecognitionCtor();

    if (!RecognitionCtor) {
      setStatus('unsupported');
      setIsListening(false);
      return;
    }

    if (!recognitionRef.current) {
      recognitionRef.current = new RecognitionCtor();
    }

    const recognition = recognitionRef.current;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      const nextTranscript = Array.from(event.results)
        .map((result) => result[0]?.transcript ?? '')
        .join(' ')
        .trim();

      setTranscript(nextTranscript);

      const normalized = normalizeVoicePhrase(nextTranscript);
      if (supportedVoicePhrases.includes(normalized)) {
        onPhraseMatch?.(normalized);
      }
    };

    recognition.onerror = () => {
      setStatus('error');
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    setStatus('listening');
    setIsListening(true);
    recognition.start();
  }, [onPhraseMatch]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  return { isListening, status, transcript, startListening, stopListening };
};
