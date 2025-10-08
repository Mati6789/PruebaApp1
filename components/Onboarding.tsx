import React, { useState } from 'react';
import { EnglishLevel } from '../types';

interface OnboardingProps {
  onStart: (level: EnglishLevel, topics: string) => void;
  isLoading: boolean;
}

const Onboarding: React.FC<OnboardingProps> = ({ onStart, isLoading }) => {
  const [level, setLevel] = useState<EnglishLevel>(EnglishLevel.INTERMEDIATE);
  const [topics, setTopics] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart(level, topics);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Personalize Your Session
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Help me tailor the conversation to your needs.
          </p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-lg font-medium text-gray-700 dark:text-gray-300">
              My English level is...
            </label>
            <div className="mt-2 grid grid-cols-3 gap-3">
              {Object.values(EnglishLevel).map((lvl) => (
                <div key={lvl}>
                  <input
                    type="radio"
                    id={lvl}
                    name="level"
                    value={lvl}
                    checked={level === lvl}
                    onChange={() => setLevel(lvl)}
                    className="sr-only"
                    disabled={isLoading}
                  />
                  <label
                    htmlFor={lvl}
                    className={`block cursor-pointer rounded-lg border py-3 px-4 text-center font-medium transition-all duration-200 ${
                      level === lvl
                        ? 'border-blue-500 bg-blue-500 text-white ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-gray-800'
                        : 'border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600'
                    }`}
                  >
                    {lvl}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="topics" className="block text-lg font-medium text-gray-700 dark:text-gray-300">
              I want to talk about...
            </label>
            <input
              id="topics"
              type="text"
              value={topics}
              onChange={(e) => setTopics(e.target.value)}
              disabled={isLoading}
              className="mt-2 block w-full rounded-md border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-3"
              placeholder="e.g., travel, movies, technology"
            />
             <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Optional. Leave blank for a general chat.</p>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Starting...' : 'Start Conversation'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Onboarding;
