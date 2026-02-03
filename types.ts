
export interface Question {
  id: string;
  audioUrl: string;
  sentence: string;
  options: string[];
  correctAnswer: string;
  comment: string;
}

export interface FlashcardData {
  front: string;
  back: string;
  portuguese: string;
  audioUrl: string;
}

export interface UserAnswers {
  [key: string]: string;
}
