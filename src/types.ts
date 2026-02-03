// src/types.ts

export interface Lesson {
  id: string;
  title: string;
  content: string; // Materi pelajaran
}

export interface Course {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}

export interface UserProgress {
  completedLessons: string[];
}