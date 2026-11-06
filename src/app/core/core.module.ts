import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { ExerciseService } from '../exercises/exercise.service';
import { AudioService } from './audio.service';
import { BackgroundSoundService } from './background-sound.service';
import { FocusHolderComponent } from './focus-holder/focus-holder.component';
import { FocusService } from './focus-holder/focus.service';
import { BackButtonComponent } from './navigation/back-button.component';
import { BreadcrumbItemComponent } from './navigation/breadcrumb-item.component';
import { BreadcrumbComponent } from './navigation/breadcrumb.component';
import { LearnBreadcrumbComponent } from './navigation/learn-breadcrumb.component';
import { NavigationComponent } from './navigation/navigation.component';
import { NavigationService } from './navigation/navigation.service';
import { RobotComponent } from './robot/robot.component';
import { RobotService } from './robot/robot.service';
import { RocketService } from './rocket.service';
import { RouterService } from './router.service';

const exports = [
  NavigationComponent,
  BreadcrumbComponent,
  RobotComponent,
  BackButtonComponent,
  BreadcrumbItemComponent,
  LearnBreadcrumbComponent,
  FocusHolderComponent
];

@NgModule({
  declarations: [...exports],
  exports,
  imports: [CommonModule, RouterModule, SharedModule],
  providers: [
    NavigationService,
    ExerciseService,
    AudioService,
    BackgroundSoundService,
    RobotService,
    RocketService,
    RouterService,
    FocusService
  ],
})
export class CoreModule { }
