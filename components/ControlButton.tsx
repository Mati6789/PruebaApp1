
import React from 'react';
import { AppState } from '../types';
import { MicIcon, StopIcon, LoadingIcon, SpeakerIcon } from './Icons';

interface ControlButtonProps {
  appState: AppState;
  onClick: () => void;
  disabled: boolean;
}

const ControlButton: React.FC<ControlButtonProps> = ({ appState, onClick, disabled }) => {
  const getButtonContent = () => {
    switch (appState) {
      case AppState.LISTENING:
        return {
          icon: <StopIcon className="w-8 h-8" />,
          text: 'Stop Listening',
          style: 'bg-red-500 hover:bg-red-600 animate-pulse',
        };
      case AppState.THINKING:
        return {
          icon: <LoadingIcon className="w-8 h-8 animate-spin" />,
          text: 'Thinking...',
          style: 'bg-gray-400 cursor-not-allowed',
        };
      case AppState.SPEAKING:
        return {
          icon: <SpeakerIcon className="w-8 h-8" />,
          text: 'AI is Speaking',
          style: 'bg-purple-500 cursor-not-allowed',
        };
      case AppState.IDLE:
      case AppState.ERROR:
      default:
        return {
          icon: <MicIcon className="w-8 h-8" />,
          text: 'Start Talking',
          style: 'bg-blue-500 hover:bg-blue-600',
        };
    }
  };

  const { icon, text, style } = getButtonContent();

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex flex-col items-center justify-center w-28 h-28 rounded-full text-white font-bold shadow-lg transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-opacity-50 ${style} ${disabled ? 'opacity-70' : 'focus:ring-blue-300'}`}
      aria-label={text}
    >
      {icon}
      <span className="text-sm mt-1">{text}</span>
    </button>
  );
};

export default ControlButton;
