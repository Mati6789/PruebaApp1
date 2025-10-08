export enum Sender {
  USER = 'user',
  AI = 'ai',
}

export interface Message {
  text: string;
  sender: Sender;
}

export enum AppState {
  AWAITING_CONFIG = 'awaiting_config',
  IDLE = 'idle',
  LISTENING = 'listening',
  THINKING = 'thinking',
  SPEAKING = 'speaking',
  ERROR = 'error',
}

export enum EnglishLevel {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced',
}
