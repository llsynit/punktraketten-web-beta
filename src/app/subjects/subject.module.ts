import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { SubjectLocationComponent } from './subject-location.component';
import { SubjectRoutingModule } from './subject-routing.module';

@NgModule({
  declarations: [
    SubjectLocationComponent,
  ],
  imports: [
    CommonModule,
    SubjectRoutingModule,
    SharedModule,
  ],
})
export class SubjectModule { }
