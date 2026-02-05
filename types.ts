
export interface User {
  username: string;
  isLoggedIn: boolean;
}

export interface Card {
  id: string;
  folderId: string;
  sentence: string;
  highlightedWord: string;
  translation: string;
  meaning: string;
  createdAt: number;
  
  // SRS Fields
  interval: number;      // Em dias
  easeFactor: number;    // Multiplicador de dificuldade (padrão 2.5)
  reps: number;          // Quantidade de revisões feitas
  nextReview: number;    // Timestamp da próxima revisão
}

export interface Folder {
  id: string;
  name: string;
  color: string;
  icon: string;
  createdAt: number;
}

export type Theme = 'light' | 'dark';

export interface AppSettings {
  dailyGoal: number;
  theme: Theme;
}

export type ViewState = 'LOGIN' | 'HOME' | 'FOLDER_DETAIL' | 'STUDY_MODE';
