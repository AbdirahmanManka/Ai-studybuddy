export interface Topic {
  id: string;
  title: string;
}

export interface Module {
  id: string;
  title: string;
  topics: string[];
}

export interface Course {
  id: string;
  title: string;
  icon: string;
  modules: Module[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface LessonContent {
  title: string;
  overview: string;
  contentMarkdown: string; // Main lesson content
  examples: string[];
  quiz: QuizQuestion[];
  nextSuggestedTopic?: string;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  COURSE = 'COURSE',
  LESSON = 'LESSON',
}
