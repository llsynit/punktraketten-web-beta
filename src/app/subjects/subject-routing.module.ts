import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SubjectLocationComponent } from './subject-location.component';

const routes: Routes = [
  { path: '', component: SubjectLocationComponent, data: { titleKey: 'navigation.choosePlanet', rocketConfig: { hasLanded: false, rotation: 45 }, robotConfig: { hideShadow: true } }, },
  {
    path: ':area',
    loadChildren: () => import('../areas/area.module').then(m => m.AreaModule),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SubjectRoutingModule { }
