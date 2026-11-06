import { Pipe, PipeTransform } from "@angular/core";
import { ExerciseOption } from "../models/exercise-option.model";

@Pipe({
    name: 'textOptions',
    standalone: false
})
export class TextOptionsPipe implements PipeTransform {
  transform(value: ExerciseOption[]): string[] {
    return value.map(option => option.text);
  }
}
