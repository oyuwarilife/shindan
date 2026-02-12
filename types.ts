export type TypeId = 
  | 'solo' 
  | 'organizer' 
  | 'empath' 
  | 'writer' 
  | 'sns' 
  | 'teacher' 
  | 'maker' 
  | 'mypace';

export interface ScoreImpact {
  typeId: TypeId;
  score: number;
}

export interface Option {
  id: string;
  label: string;
  impacts: ScoreImpact[];
}

export interface Question {
  id: number;
  title: string;
  text: string;
  options: Option[];
}

export interface TypeDetail {
  id: TypeId;
  name: string;
  features: string;
  jobs: string[];
  tips: string[];
  cautions: string[];
  color: string;
  iconName: string;
}

export interface ResultProps {
  scores: Record<TypeId, number>;
  onRestart: () => void;
}