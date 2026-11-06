import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { BlockLocationComponent } from './block-location.component';
import { BlockRoutingModule } from './block-routing.module';
import { BlockGuard } from './block.guard';

@NgModule({
  declarations: [
    BlockLocationComponent,
  ],
  imports: [
    CommonModule,
    BlockRoutingModule,
  ],
  providers: [BlockGuard]
})
export class BlockModule { }
