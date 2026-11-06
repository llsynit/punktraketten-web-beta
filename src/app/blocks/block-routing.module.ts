import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BlockLocationComponent } from './block-location.component';
import { BlockGuard } from './block.guard';

const routes: Routes = [
  {
    path: '',
    component: BlockLocationComponent,
    canActivate: [BlockGuard]
  },
  {
    path: 'slut',
    loadChildren: () => import('../feedback/feedback.module').then(m => m.FeedbackModule),
  },
  {
    path: ':exercise',
    loadChildren: () => import('../exercises/exercises.module').then(m => m.ExercisesModule),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BlockRoutingModule { }
