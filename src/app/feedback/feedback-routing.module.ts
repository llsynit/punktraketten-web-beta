import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FeedbackMissionComponent } from './feedback-mission.component';

const routes: Routes = [
  {
    path: '',
    component: FeedbackMissionComponent,
    data: { rocketConfig: { hasLanded: true } }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FeedbackRoutingModule { }
