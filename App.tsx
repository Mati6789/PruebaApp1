import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Message, Sender, AppState, EnglishLevel } from './types';
import { geminiService } from './services/geminiService';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import type { Chat } from '@google/genai';
import Header from './components/Header';
import ConversationBubble from './components/ConversationBubble';
import ControlButton from './components/ControlButton';
import Onboarding from './components/Onboarding';
import ErrorDisplay from './components/ErrorDisplay';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [appState, setAppState] = useState<AppState>(AppState.AWAITING_CONFIG);
  const [error, setError] = useState<string | null>(null);
  const chatRef = useRef<Chat | null>(null);
  const conversationEndRef = useRef<HTMLDivElement>(null);

  const { speak, isSpeaking, supportedVoices } = useSpeechSynthesis({
    onStart: () => setAppState(AppState.SPEAKING),
    onEnd: () => setAppState(AppState.IDLE),
  });

  const handleRecognitionResult = useCallback(async (transcript: string) => {
    if (!transcript) return;

    setMessages((prev) => [...prev, { text: transcript, sender: Sender.USER }]);
    setAppState(AppState.THINKING);

    try {
      if (!chatRef.current) {
        throw new Error('Chat session not initialized.');
      }
      const aiResponse = await geminiService.sendMessage(chatRef.current, transcript);
      setMessages((prev) => [...prev, { text: aiResponse, sender: Sender.AI }]);
      const englishVoice = supportedVoices.find(v => v.lang.startsWith('en-US') && v.name.includes('Google'));
      speak(aiResponse, englishVoice || supportedVoices.find(v => v.lang.startsWith('en-US')));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to get response from AI: ${errorMessage}`);
      setAppState(AppState.ERROR);
    }
  }, [speak, supportedVoices]);

  const { isListening, startListening, stopListening, recognitionError } = useSpeechRecognition({
    onResult: handleRecognitionResult,
    onStart: () => setAppState(AppState.LISTENING),
    onEnd: () => {
      if(appState === AppState.LISTENING) {
        setAppState(AppState.IDLE);
      }
    },
  });
  
  useEffect(() => {
    if(recognitionError) {
      setError(`Speech Recognition Error: ${recognitionError}`);
      setAppState(AppState.ERROR);
    }
  }, [recognitionError]);


  const handleStartConversation = useCallback(async (level: EnglishLevel, topics: string) => {
    setAppState(AppState.THINKING);
    setError(null);
    try {
      const chat = await geminiService.createChat(level, topics);
      chatRef.current = chat;
      
      const firstMessage = "Let's begin! Say hello or ask me a question to start our conversation.";
      const aiResponse = await geminiService.sendMessage(chat, firstMessage);

      setMessages([{ text: aiResponse, sender: Sender.AI }]);
      
      const englishVoice = supportedVoices.find(v => v.lang.startsWith('en-US') && v.name.includes('Google'));
      speak(aiResponse, englishVoice || supportedVoices.find(v => v.lang.startsWith('en-US')));
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Initialization failed: ${errorMessage}`);
      setAppState(AppState.ERROR);
    }
  }, [speak, supportedVoices]);


  useEffect(() => {
    conversationEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleButtonClick = () => {
    setError(null);
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };
  
  const isButtonDisabled = appState === AppState.THINKING || appState === AppState.SPEAKING;

  if (appState === AppState.AWAITING_CONFIG || (appState === AppState.THINKING && messages.length === 0)) {
      const isLoading = appState === AppState.THINKING && messages.length === 0;
      return <Onboarding onStart={handleStartConversation} isLoading={isLoading} />;
  }

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100">
      <Header />
      <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((msg, index) => (
            <ConversationBubble key={index} message={msg} />
          ))}
          <div ref={conversationEndRef} />
        </div>
      </main>
      <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 p-4 sticky bottom-0">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          {error && <ErrorDisplay message={error} />}
          <ControlButton
            appState={appState}
            onClick={handleButtonClick}
            disabled={isButtonDisabled}
          />
        </div>
      </footer>
    </div>
  );
};

export default App;
