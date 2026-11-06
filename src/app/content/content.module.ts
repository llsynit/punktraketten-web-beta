import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ExercisesModule } from '../exercises/exercises.module';
import { FeedbackModule } from '../feedback/feedback.module';
import { SharedModule } from '../shared/shared.module';
import { ContentLocationComponent } from './content-location.component';
import { ContentRoutingModule } from './content-routing.module';

@NgModule({
  declarations: [
    ContentLocationComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    ExercisesModule,
    FeedbackModule,
    ContentRoutingModule,
  ],
})
export class ContentModule { }