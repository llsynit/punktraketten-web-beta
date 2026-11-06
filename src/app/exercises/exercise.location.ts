import { Component, ElementRef, OnInit, ViewChild, inject } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngxs/store';
import { Observable, distinctUntilChanged, filter } from 'rxjs';
import { StudentContentQueries } from 'src/app/home/state/student-content.queries';
import { ExerciseService } from './exercise.service';
import { ExerciseTypeSound } from './models/exercise-type-sound';
import { Exercise } from './models/exercise.model';

@UntilDestroy()
@Component({
    templateUrl: './exercise.location.html',
    standalone: false
})
export class ExerciseLocation implements OnInit {

  public exercise: Exercise;
  public currentBlockName$: Observable<string> = inject(Store).select(StudentContentQueries.currentBlockName());

  @ViewChild('audioText') audioTextElement: ElementRef;

  constructor(
    private state$: Store,
    private exerciseService: ExerciseService,
  ) {
  }

  ngOnInit(): void {
    this.state$.select(StudentContentQueries.currentExercise())
      .pipe(
        filter(exercise => !!exercise),
        distinctUntilChanged((prev, curr) => prev?.key === curr?.key),
        untilDestroyed(this))
      .subscribe(exercise => {
        if (exercise) {
          setTimeout(() => this.exercise = { ...exercise }, 0);
        }
      });
  }

  public onAnswered(isCorrect: boolean) {
    this.exerciseService.giveFeedback(isCorrect);
  }

  public nextExercise() {
    setTimeout(() => this.exerciseService.nextExercise(), 0);
  }

  public get soundExercise() {
    return this.exercise as ExerciseTypeSound;
  }
}
