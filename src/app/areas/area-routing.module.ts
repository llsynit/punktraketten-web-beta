import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AreaLocationComponent } from './area-location.component';

const routes: Routes = [
  { path: '', component: AreaLocationComponent, data: { titleKey: 'navigation.chooseMission', rocketConfig: { hasLanded: true } }, },
  {
    path: ':block',
    loadChildren: () => import('../blocks/block.module').then(m => m.BlockModule),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AreaRoutingModule { }
