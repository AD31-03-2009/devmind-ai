
export enum View {
  CHAT = 'CHAT',
  DEBUG = 'DEBUG',
  ACADEMY = 'ACADEMY',
  FORGE = 'FORGE',
  SETTINGS = 'SETTINGS'
}

export interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}

export interface Lesson {
  title: string;
  content: string;
  codeExample?: string;
  exercises: string[];
}

export interface Idea {
  title: string;
  description: string;
  stack: string[];
  complexity: 'Beginner' | 'Intermediate' | 'Advanced';
}
