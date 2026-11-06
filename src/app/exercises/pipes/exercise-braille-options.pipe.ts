import { Pipe, PipeTransform } from "@angular/core";
import { ExerciseOption } from "../models/exercise-option.model";

@Pipe({
    name: 'brailleOptions',
    standalone: false
})
export class BrailleOptionsPipe implements PipeTransform {
  transform(value: ExerciseOption[]): string[] {
    return value.map(option => option.unicode);
  }
}
