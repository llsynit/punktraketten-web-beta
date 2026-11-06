import { ExerciseOption } from "./exercise-option.model";
import { Exercise } from "./exercise.model";

export interface ExerciseTypeSelect extends Exercise {
  options: ExerciseOption[];
}
