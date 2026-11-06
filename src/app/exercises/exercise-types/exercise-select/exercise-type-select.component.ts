import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ExerciseOption } from '../../models/exercise-option.model';
import { ExerciseTypeBase } from '../exercise-type-base';

@Component({
    selector: 'exercise-type-select',
    templateUrl: './exercise-type-select.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class ExerciseTypeSelectComponent extends ExerciseTypeBase {

  @Input()
  public options: ExerciseOption[];

  constructor() {
    super();
  }

  public onSubmit(index: number) {
    this.answered.emit(this.isCorrect(index));
  }

  public isCorrect(index: number) {
    return !!this.options[index]?.isCorrect;
  }
}
