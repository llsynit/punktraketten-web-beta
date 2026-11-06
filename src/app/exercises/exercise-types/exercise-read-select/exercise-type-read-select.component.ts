import { Component, ElementRef, Input, ViewChild } from "@angular/core";
import { UntilDestroy } from "@ngneat/until-destroy";
import { UNICODE_CONSTANTS } from "src/app/core/constants/unicode.constant";
import { ExerciseService } from "../../exercise.service";
import { ExerciseOption } from "../../models/exercise-option.model";
import { ExerciseTypeBase } from "../exercise-type-base";

@UntilDestroy()
@Component({
  selector: 'exercise-type-read-select',
  templateUrl: './exercise-type-read-select.component.html',
  styleUrls: [],
  standalone: false
})
export class ExerciseTypeReadSelectComponent extends ExerciseTypeBase {

  readonly NUMBER_CHAR = UNICODE_CONSTANTS.numberCharacter;

  @ViewChild('answerControl') answerElement: ElementRef;

  @Input()
  public question: string = "";

  @Input()
  public questionUnicode: string = "";

  @Input()
  public options: ExerciseOption[];

  @Input()
  public showSpaces: boolean;

  constructor(public exerciseService: ExerciseService) {
    super();
  }

  public get formattedQuestion() {
    let formatted = this.showSpaces ? this.exerciseService.getFormattedString(this.question) : this.question.split('');

    return this.exerciseService.addSpaceBeforeNumber(formatted);
  }

  public get formattedUnicode() {
    return this.showSpaces ? this.exerciseService.getFormattedUnicode(this.questionUnicode) : this.questionUnicode.split(/(?<=;)/);
  }

  public onSubmit(index: number) {
    this.answered.emit(this.isCorrect(index));
  }

  public isCorrect(index: number) {
    return !!this.options[index]?.isCorrect;
  }

  public hideCharacter(unicode: string) {
    return unicode === this.NUMBER_CHAR || unicode === ` ${this.NUMBER_CHAR}`;
  }
}
