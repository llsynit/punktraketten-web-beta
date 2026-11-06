import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ExerciseService } from '../../exercise.service';
import { ExerciseOption } from '../../models/exercise-option.model';
import { ExerciseTypeBase } from '../exercise-type-base';

@Component({
    selector: 'exercise-type-boolean',
    templateUrl: './exercise-type-boolean.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class ExerciseTypeBooleanComponent extends ExerciseTypeBase {

  public options: ExerciseOption[] = [
    {
      text: 'ja',
      unicode: '&#10266;&#10241;',
    },
    {
      text: 'nei',
      unicode: '&#10269;&#10257;&#10250;',
    },
  ];

  @Input()
  public isAnswerTrue: boolean;

  constructor(public exerciseService: ExerciseService) {
    super();
  }

  public onSubmit(index: number) {
    this.answered.emit(this.isCorrect(index));
  }

  public isCorrect(index: number) {
    if (index > -1) {
      return this.isAnswerTrue === (index === 0);
    } else {
      return false;
    }
  }
}
