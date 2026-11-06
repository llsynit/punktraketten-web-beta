import { ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { UNICODE_CONSTANTS } from 'src/app/core/constants/unicode.constant';
import { ExerciseService } from '../exercise.service';

@UntilDestroy()
@Component({
    selector: 'select-answer-component',
    templateUrl: './select-answer.component.html',
    styleUrls: ['./select-answer.component.scss'],
    standalone: false
})
export class SelectAnswerComponent implements OnInit {

  readonly NUMBER_CHAR = UNICODE_CONSTANTS.numberCharacter;

  @ViewChild('answerControl') answerElement: ElementRef;

  @Input()
  public textOptions: string[];

  @Input()
  public brailleOptions: string[];

  @Input()
  public optionSpacing: number = 1;

  @Output()
  public submit = new EventEmitter<number>();

  public selectedAnswer: string = '';

  constructor(private exerciseService: ExerciseService, private changeDetectorRef: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.exerciseService.resetExercise$.pipe(
      untilDestroyed(this),
    ).subscribe(() => this.setFocusAnswerControl());
  }

  public setFocusAnswerControl() {
    setTimeout(() => {
      this.resetAnswer();
      this.answerElement.nativeElement.focus();
    }, 0);
  }

  public resetAnswer() {
    this.selectedAnswer = '';
    this.changeDetectorRef.detectChanges();
  }

  onSubmit(event: Event) {
    const element = event.target as HTMLElement;
    const optionElement = element.closest('.option-item') as HTMLElement;
    const index = Number(optionElement?.dataset.answer);

    this.selectedAnswer = index !== null ? this.textOptions[index] : "";

    this.submit.emit(index);
  }

  public get optionSpaceArray() {
    return Array(this.optionSpacing);
  }

  public formattedQuestion(option: string) {
    return this.exerciseService.addSpaceBeforeNumber(option.split(''));
  }

  public formattedUnicode(option: string) {
    return option.split(/(?<=;)/);
  }
}
