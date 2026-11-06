import { Exercise } from "./exercise.model";

export interface ExerciseTypeRead extends Exercise {
  question: string;
  questionUnicode: string;
  answer: string;
  showSpaces: boolean;
};
