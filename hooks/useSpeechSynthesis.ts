
import { useState, useEffect, useCallback } from 'react';

interface SpeechSynthesisHook {
  speak: (text: string, voice?: SpeechSynthesisVoice) => void;
  cancel: () => void;
  isSpeaking: boolean;
  supportedVoices: SpeechSynthesisVoice[];
}

interface SpeechSynthesisOptions {
  onStart?: () => void;
  onEnd?: () => void;
}

export const useSpeechSynthesis = ({ onStart, onEnd }: SpeechSynthesisOptions): SpeechSynthesisHook => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [supportedVoices, setSupportedVoices] = useState<SpeechSynthesisVoice[]>([]);
  
  useEffect(() => {
    const handleVoicesChanged = () => {
        const voices = window.speechSynthesis.getVoices();
        setSupportedVoices(voices);
    };
    
    window.speechSynthesis.onvoiceschanged = handleVoicesChanged;
    handleVoicesChanged(); // initial call
    
    return () => {
        window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const speak = useCallback((text: string, voice?: SpeechSynthesisVoice) => {
    if (!window.speechSynthesis) {
      console.warn("Speech synthesis is not supported in this browser.");
      return;
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    if(voice) {
        utterance.voice = voice;
    }
    
    utterance.onstart = () => {
      setIsSpeaking(true);
      onStart?.();
    };
    
    utterance.onend = () => {
      setIsSpeaking(false);
      onEnd?.();
    };

    utterance.onerror = (event) => {
        console.error("SpeechSynthesis Error", event);
        setIsSpeaking(false);
        onEnd?.(); // also trigger onEnd on error
    };

    window.speechSynthesis.speak(utterance);
  }, [onStart, onEnd]);

  const cancel = useCallback(() => {
    if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    }
  }, []);

  return { speak, cancel, isSpeaking, supportedVoices };
};
