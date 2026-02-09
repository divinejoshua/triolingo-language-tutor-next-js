export interface Question {
  type: 'multiple-choice';
  prompt: string;
  word?: string;
  pronunciation?: string;
  options: string[];
  correct: number;
}

export interface Lesson {
  id: number;
  title: string;
  icon: string;
  questions: Question[];
}

export interface Language {
  name: string;
  greeting: string;
  flag: string;
  lessons: Lesson[];
}

export interface LanguageData {
  [key: string]: Language;
}

export interface UserProgress {
  xp: number;
  streak: number;
  hearts: number;
  completedLessons: { [languageKey: string]: number[] };
  lastPlayed: string | null;
}

export type LessonStatus = 'completed' | 'current' | 'locked';
