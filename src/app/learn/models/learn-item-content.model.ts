import { ExerciseOption } from "src/app/exercises/models/exercise-option.model";
import { ExerciseType } from "src/app/exercises/models/exercise-type.model";

export interface LearnItemContentModel {
  audio: string;
  endingAudio: string;
  audioText: string;
  key: string;
  contentType: ExerciseType;
  answer?: string | boolean;
  active?: boolean;
  options?: ExerciseOption;
  question?: string;
  questionUnicode?: string;
  backgroundImage?: string;
  isActive: boolean;
  audioDuration: number;
  robotAnimation: string;
  endingAnimation: string;
}
