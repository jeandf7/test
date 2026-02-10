export interface QuestionnaireAnswer {
  questionId: string;
  answer: string;
}

export interface QuestionnaireData {
  answers: QuestionnaireAnswer[];
}

export interface Question {
  id: string;
  question: string;
  options: string[];
}
