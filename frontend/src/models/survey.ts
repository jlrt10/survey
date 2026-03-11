export interface Option {
  id?: string;
  text: string;
}

export interface Question {
  id?: string;
  title: string;
  type: string;
  options: Option[];
}

export interface Survey {
  id?: string;
  title: string;
  description?: string;
  questions: Question[];
}
