export type AppNavModule =
  | 'chat'
  | 'image'
  | 'video'
  | 'voice'
  | 'music'
  | 'code'
  | 'document'
  | 'website'
  | 'presentation'
  | 'social'
  | 'search'
  | 'business'
  | 'education'
  | 'settings';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  mode?: string;
  isError?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  pinned: boolean;
  messages: ChatMessage[];
  updatedAt: string;
  domainMode: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  plan: 'Free' | 'Pro' | 'Business' | 'Enterprise';
  is2FAEnabled: boolean;
  apiKey?: string;
}

export interface GeneratedCode {
  language: string;
  code: string;
  explanation: string;
  debugNotes?: string;
}

export interface GeneratedWebsite {
  title: string;
  htmlCode: string;
  features: string[];
}

export interface SlideItem {
  slideNumber: number;
  title: string;
  layout: string;
  bullets: string[];
  speakerNotes: string;
}

export interface FlashcardItem {
  front: string;
  back: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}
