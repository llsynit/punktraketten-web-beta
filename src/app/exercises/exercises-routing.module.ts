import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ExerciseLocation } from './exercise.location';

const routes: Routes = [
  { path: '', component: ExerciseLocation, data: { rocketConfig: { hasLanded: true } } },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExercisesRoutingModule { }
