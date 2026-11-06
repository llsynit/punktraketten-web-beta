import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { AudioButtonComponent } from './audio-button.component';
import { ExerciseTypeBooleanComponent } from './exercise-types/exercise-boolean/exercise-type-boolean.component';
import { ExerciseTypeReadSelectComponent } from './exercise-types/exercise-read-select/exercise-type-read-select.component';
import { ExerciseTypeReadComponent } from './exercise-types/exercise-read/exercise-type-read.component';
import { ExerciseTypeSelectComponent } from './exercise-types/exercise-select/exercise-type-select.component';
import { ExerciseTypeWriteComponent } from './exercise-types/exercise-write/exercise-type-write.component';
import { SelectAnswerComponent } from './exercise-types/select-answer.component';
import { ExerciseLocation } from './exercise.location';
import { ExerciseService } from './exercise.service';
import { ExerciseComponent } from './exercise/exercise.component';
import { BrailleOptionsPipe } from './pipes/exercise-braille-options.pipe';
import { TextOptionsPipe } from './pipes/exercise-text-options.pipe';

@NgModule({
  declarations: [
    ExerciseLocation,
    ExerciseComponent,
    ExerciseTypeReadComponent,
    ExerciseTypeBooleanComponent,
    ExerciseTypeSelectComponent,
    ExerciseTypeWriteComponent,
    ExerciseTypeReadSelectComponent,
    AudioButtonComponent,
    SelectAnswerComponent,
    BrailleOptionsPipe,
    TextOptionsPipe,
  ],
  exports: [
    ExerciseComponent,
    AudioButtonComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
  ],
  providers: [
    ExerciseService
  ]
})
export class ExercisesModule { }