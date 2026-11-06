import { ExerciseType } from "./exercise-type.model";

export interface Exercise {
  key: string;
  contentType: ExerciseType;
  audio: string;
  audioText: string;
  isActive: boolean;
  orderIndex?: number;
}
