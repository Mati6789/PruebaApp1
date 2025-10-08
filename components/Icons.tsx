
import React from 'react';

interface IconProps {
  className?: string;
}

export const MicIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
  </svg>
);

export const StopIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
    <path d="M6 6h12v12H6z" />
  </svg>
);

export const LoadingIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.75V6.25m0 11.5v1.5M17.25 6.75l-1.06 1.06M7.81 16.19l-1.06 1.06M6.25 12H4.75m14.5 0h-1.5m-1.06-5.25l-1.06-1.06M16.19 16.19l1.06 1.06" />
  </svg>
);

export const SpeakerIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
  </svg>
);

export const UserIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
);

export const AiIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.25278V6.25278C10.4553 6.25278 9.16667 7.13485 8.58333 8.41667M12 6.25278V6.25278C13.5447 6.25278 14.8333 7.13485 15.4167 8.41667M12 6.25278V4.83333M8.58333 8.41667V8.41667C6.4665 8.41667 4.75 10.1332 4.75 12.25V12.25C4.75 14.3668 6.4665 16.0833 8.58333 16.0833V16.0833M8.58333 8.41667L9.41667 12.25M15.4167 8.41667V8.41667C17.5335 8.41667 19.25 10.1332 19.25 12.25V12.25C19.25 14.3668 17.5335 16.0833 15.4167 16.0833V16.0833M15.4167 8.41667L14.5833 12.25M8.58333 16.0833H15.4167M8.58333 16.0833L7.75 19.1667M15.4167 16.0833L16.25 19.1667" />
    </svg>
);
