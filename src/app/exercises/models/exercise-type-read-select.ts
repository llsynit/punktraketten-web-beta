import { ExerciseOption } from "./exercise-option.model";
import { Exercise } from "./exercise.model";

export interface ExerciseTypeReadSelect extends Exercise {
    question: string;
    questionUnicode: string;
    showSpaces: boolean;
    options: ExerciseOption[];
};