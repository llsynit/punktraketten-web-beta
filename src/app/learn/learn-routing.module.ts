import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LearnItemGuard } from './learn-item.guard';
import { LearnItemComponent } from './learn-item/learn-item.component';
import { LearnLocationComponent } from './learn-location.component';
import { LearnSectionGuard } from './learn-section.guard';
import { LearnSectionComponent } from './learn-section/learn-section.component';

const routes: Routes = [
  { path: '', component: LearnLocationComponent, data: { title: `Teststationen` } },
  {
    path: ':section',
    component: LearnSectionComponent,
    canActivate: [LearnSectionGuard],
  },
  {
    path: ':section/:item',
    component: LearnItemComponent,
    canActivate: [LearnItemGuard],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LearnRoutingModule { }
