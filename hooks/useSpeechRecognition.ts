
import { useState, useEffect, useRef, useCallback } from 'react';

// FIX: Define a minimal interface for the SpeechRecognition API to resolve the "Cannot find name 'SpeechRecognition'" error.
// This is necessary when the environment doesn't include the full Web Speech API typings.
interface SpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onstart: () => void;
  onend: () => void;
  onerror: (event: { error: string }) => void;
  onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionHook {
  isListening: boolean;
  startListening: () => void;
  stopListening: () => void;
  recognitionError: string | null;
  isSupported: boolean;
}

interface SpeechRecognitionOptions {
  onResult: (transcript: string) => void;
  onStart?: () => void;
  onEnd?: () => void;
}

// Fix for errors on lines 18 and 24:
// 1. Cast `window` to `any` to access non-standard `SpeechRecognition` and `webkitSpeechRecognition` properties.
// 2. Rename the `SpeechRecognition` constant to `SpeechRecognitionAPI` to avoid shadowing the global `SpeechRecognition` type,
//    which resolves the type error for `recognitionRef`.
const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
const isSupported = !!SpeechRecognitionAPI;

export const useSpeechRecognition = ({ onResult, onStart, onEnd }: SpeechRecognitionOptions): SpeechRecognitionHook => {
  const [isListening, setIsListening] = useState(false);
  const [recognitionError, setRecognitionError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    if (!isSupported) {
      setRecognitionError("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition: SpeechRecognition = new SpeechRecognitionAPI();
    recognition.lang = 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      onStart?.();
    };

    recognition.onend = () => {
      setIsListening(false);
      onEnd?.();
    };

    recognition.onerror = (event) => {
      setRecognitionError(event.error);
      setIsListening(false);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };
    
    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, [onResult, onStart, onEnd]);

  const startListening = useCallback(() => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
        setRecognitionError(null);
      } catch(e) {
        // This can happen if start() is called too close to a previous stop().
        console.error("Error starting recognition:", e);
        setRecognitionError("Could not start listening. Please try again.");
      }
    }
  }, [isListening]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  }, [isListening]);

  return { isListening, startListening, stopListening, recognitionError, isSupported };
};
