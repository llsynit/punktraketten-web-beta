import { AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild } from "@angular/core";
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { UNICODE_CONSTANTS } from "src/app/core/constants/unicode.constant";
import { ExerciseService } from "../../exercise.service";
import { ExerciseTypeBase } from "../exercise-type-base";

@UntilDestroy()
@Component({
    selector: 'exercise-type-read',
    templateUrl: './exercise-type-read.component.html',
    styleUrls: [],
    standalone: false
})
export class ExerciseTypeReadComponent extends ExerciseTypeBase implements OnInit, AfterViewInit {

  readonly NUMBER_CHAR = UNICODE_CONSTANTS.numberCharacter;

  @ViewChild('answerControl') answerElement: ElementRef;

  @Input()
  public question: string = "";

  @Input()
  public questionUnicode: string = "";

  @Input()
  public answer: string = "";

  @Input()
  public showSpaces: boolean;

  constructor(public exerciseService: ExerciseService) {
    super();
  }

  ngOnInit() {
    this.exerciseService.resetExercise$
      .pipe(untilDestroyed(this))
      .subscribe(() => this.setFocusAnswerControl());
  }

  ngAfterViewInit(): void {
    this.setFocusAnswerControl();
  }

  public setFocusAnswerControl() {
    // Reset first; focus only after the control is present in the view.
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

  public get formattedQuestion() {
    const question = this.question ?? '';
    const formatted = this.showSpaces
      ? this.exerciseService.getFormattedString(question)
      : question.split('');

    return this.exerciseService.addSpaceBeforeNumber(formatted);
  }

  public get formattedUnicode() {
    const questionUnicode = this.questionUnicode ?? '';
    return this.showSpaces
      ? this.exerciseService.getFormattedUnicode(questionUnicode)
      : questionUnicode.split(/(?<=;)/);
  }

  public hideCharacter(unicode: string) {
    return unicode === this.NUMBER_CHAR || unicode === ` ${this.NUMBER_CHAR}`;
  }
}
