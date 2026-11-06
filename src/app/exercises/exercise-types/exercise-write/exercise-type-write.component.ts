import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { ExerciseService } from '../../exercise.service';
import { ExerciseTypeBase } from '../exercise-type-base';

@UntilDestroy()
@Component({
    selector: 'exercise-type-write',
    templateUrl: './exercise-type-write.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class ExerciseTypeWriteComponent extends ExerciseTypeBase implements OnInit, AfterViewInit {

  @ViewChild('answerControl') answerElement: ElementRef;

  @Input()
  public answer: string;

  constructor(public exerciseService: ExerciseService) {
    super();
  }

  ngOnInit() {
    this.exerciseService.resetExercise$
      .pipe(untilDestroyed(this))
      .subscribe(() => {
        this.setFocusAnswerControl();
        this.resetAnswer();
      });
  }

  ngAfterViewInit(): void {
    this.setFocusAnswerControl();
  }

  public setFocusAnswerControl() {
    this.resetAnswer();
    setTimeout(() => this.answerElement?.nativeElement?.focus(), 0);
  }

  public onSubmit(event: Event) {
    const input = event.target as HTMLInputElement;
    const isCorrect = this.correctAnswer(input.value);

    this.answered.emit(isCorrect);
  }

  private resetAnswer() {
    this.answerElement.nativeElement.value = '';
  }

  public correctAnswer(value: string): boolean {
    return value.toLowerCase() === this.answer.toLowerCase() ||
      value.toLowerCase() === `${this.answer.toLowerCase()} `;
  }
}
