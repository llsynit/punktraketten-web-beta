import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { AreaLocationComponent } from './area-location.component';
import { AreaRoutingModule } from './area-routing.module';

@NgModule({
  declarations: [
    AreaLocationComponent,
  ],
  imports: [
    CommonModule,
    AreaRoutingModule,
    SharedModule
  ],
})
export class AreaModule { }
