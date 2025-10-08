
import React from 'react';
import { Message, Sender } from '../types';
import { UserIcon, AiIcon } from './Icons';

interface ConversationBubbleProps {
  message: Message;
}

const ConversationBubble: React.FC<ConversationBubbleProps> = ({ message }) => {
  const isUser = message.sender === Sender.USER;

  const bubbleClasses = isUser
    ? 'bg-blue-500 text-white rounded-br-none'
    : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-bl-none';
  
  const containerClasses = isUser ? 'justify-end' : 'justify-start';

  return (
    <div className={`flex items-end gap-3 w-full ${containerClasses}`}>
       {!isUser && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
          <AiIcon className="w-6 h-6 text-gray-600 dark:text-gray-300"/>
        </div>
      )}
      <div className={`max-w-[80%] p-3 md:p-4 rounded-2xl shadow ${bubbleClasses}`}>
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
      {isUser && (
         <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-200 dark:bg-blue-900 flex items-center justify-center">
          <UserIcon className="w-6 h-6 text-blue-600 dark:text-blue-300"/>
        </div>
      )}
    </div>
  );
};

export default ConversationBubble;
