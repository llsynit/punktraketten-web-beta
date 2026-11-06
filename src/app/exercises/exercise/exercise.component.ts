import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { DELAY_CONSTANTS } from 'src/app/core/constants/delay.constant';
import { FocusService } from 'src/app/core/focus-holder/focus.service';
import { ExerciseService } from '../exercise.service';
import { ExerciseTypeBoolean } from '../models/exercise-type-boolean';
import { ExerciseTypeRead } from '../models/exercise-type-read';
import { ExerciseTypeReadSelect } from '../models/exercise-type-read-select';
import { ExerciseTypeSelect } from '../models/exercise-type-select';
import { ExerciseTypeWrite } from '../models/exercise-type-write';
import { Exercise } from '../models/exercise.model';

@Component({
    selector: 'exercise-component',
    templateUrl: './exercise.component.html',
    standalone: false
})
export class ExerciseComponent implements OnChanges {

  @Input()
  public exercise: Exercise;

  @Output()
  public answered = new EventEmitter<boolean>();

  constructor(private exerciseService: ExerciseService, private focusService: FocusService) {
  }

  ngOnChanges() {
    // Input tasks reset and focus when their keyed view is created.
    // Keep the delayed reset for the selection controls.
    if (['LyssnaSvara', 'Ljud', 'LasSvara', 'LasSvaraGrupp'].includes(this.exercise.contentType)) {
      return;
    }
    // Ignore a delayed reset if a different exercise has since arrived.
    const exerciseKey = this.exercise?.key;
    setTimeout(() => {
      if (this.exercise?.key === exerciseKey) {
        this.exerciseService.resetExercise();
      }
    }, DELAY_CONSTANTS.resetExercise);
  }

  public get booleanExercise() {
    return this.exercise as ExerciseTypeBoolean;
  }

  public get selectExercise() {
    return this.exercise as ExerciseTypeSelect;
  }

  public get readExercise() {
    return this.exercise as ExerciseTypeRead;
  }

  public get writeExercise() {
    return this.exercise as ExerciseTypeWrite;
  }

  public get readSelectExercise() {
    return this.exercise as ExerciseTypeReadSelect;
  }

  public onAnswered(isCorrect: boolean) {
    if (isCorrect) {
      this.focusService.activateFocusHolder();
    }

    this.answered.emit(isCorrect);
  }
}
