import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotFoundComponent } from './not-found/not-found.component';
import { StartLocationComponent } from './start/start-location.component';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'start',
  },
  {
    path: 'teststationen',
    loadChildren: () => import('./learn/learn.module').then(m => m.LearnModule),
    data: {
      rocketConfig: {
        hasLanded: true
      }
    },
  },
  {
    path: 'start',
    component: StartLocationComponent,
    data: {
      rocketConfig: {
        rotation: 45
      },
      robotConfig: {
        hideShadow: true
      }
    },
  },
  {
    path: 'ovningar',
    loadChildren: () => import('./content/content.module').then(m => m.ContentModule),
  },
  {
    path: ':subject',
    redirectTo: 'ovningar/:subject',
    pathMatch: 'full'
  },
  {
    path: '**',
    component: NotFoundComponent
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    useHash: new URL(document.baseURI).pathname === '/punktraketten-web/',
  })],
  exports: [RouterModule],
})
export class AppRoutingModule { }