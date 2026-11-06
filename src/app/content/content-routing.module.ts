import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ContentLocationComponent } from './content-location.component';

const routes: Routes = [
  {
    path: '',
    component: ContentLocationComponent,
    data: {
      titleKey: 'navigation.chooseContent',
      rocketConfig: {
        hasLanded: true
      }
    }
  },
  {
    path: '**',
    component: ContentLocationComponent,
    data: {
      rocketConfig: {
        hasLanded: true
      }
    }
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ContentRoutingModule { }