export type Page = 
  | 'index' 
  | 'accueil' 
  | 'propos' 
  | 'projet' 
  | 'mission' 
  | 'contact' 
  | 'jeux' 
  | 'jeux-quiz';

export type ProjectCategory = 'all' | 'en-cours' | 'accomplis' | 'a-venir';

export interface Project {
  id: string;
  title: string;
  category: 'en-cours' | 'accomplis' | 'a-venir';
  shortDesc: string;
  longDesc: string;
  tech: string[];
  image: string;
  iconName: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}
