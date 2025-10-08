
import React from 'react';
import { MicIcon } from './Icons';

const WelcomeMessage: React.FC = () => {
  return (
    <div className="text-center p-8 bg-white dark:bg-gray-700 rounded-lg shadow-md border border-gray-200 dark:border-gray-600">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
        Welcome to your English Conversation Pal!
      </h2>
      <p className="text-gray-600 dark:text-gray-300 mb-6">
        Ready to practice? Click the microphone button below and start a conversation.
      </p>
      <div className="flex justify-center items-center">
        <MicIcon className="w-12 h-12 text-blue-500" />
      </div>
    </div>
  );
};

export default WelcomeMessage;
