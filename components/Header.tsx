
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-900 shadow-md p-4 sticky top-0 z-10">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-blue-600 dark:text-blue-400">
          English Conversation Pal
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Your AI-powered partner for practicing spoken English
        </p>
      </div>
    </header>
  );
};

export default Header;
