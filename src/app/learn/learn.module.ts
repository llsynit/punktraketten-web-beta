import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NgxsModule } from '@ngxs/store';
import { ExercisesModule } from '../exercises/exercises.module';
import { SharedModule } from '../shared/shared.module';
import { LearnItemGuard } from './learn-item.guard';
import { LearnItemComponent } from './learn-item/learn-item.component';
import { LearnLocationComponent } from './learn-location.component';
import { LearnAudioListItemComponent } from './learn-navigaton-list/learn-audio-list-item.component';
import { LearnNavigationListComponent } from './learn-navigaton-list/learn-navigation-list.component';
import { LearnRoutingModule } from './learn-routing.module';
import { LearnSectionGuard } from './learn-section.guard';
import { LearnSectionComponent } from './learn-section/learn-section.component';
import { LearnService } from './learn.service';
import { LearnContentFacade } from './state/learn-content.facade';
import { LearnContentState } from './state/learn-content.state';

@NgModule({
  declarations: [
    LearnLocationComponent,
    LearnSectionComponent,
    LearnItemComponent,
    LearnAudioListItemComponent,
    LearnNavigationListComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    LearnRoutingModule,
    NgxsModule.forFeature([LearnContentState]),
    ExercisesModule,
  ],
  providers: [
    LearnService,
    LearnContentFacade,
    LearnSectionGuard,
    LearnItemGuard
  ]
})
export class LearnModule { }
