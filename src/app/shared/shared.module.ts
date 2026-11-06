import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LoadingSpinnerComponent } from './loading-spinner/loading-spinner.component';
import { NavigationListItemComponent } from './navigation-list/navigation-list-item.component';
import { NavigationListComponent } from './navigation-list/navigation-list.component';
import { PlanetComponent } from './planet/planet.component';
import { PlanetService } from './planet/planet.service';
import { FlyingRocketComponent } from './rocket/flying-rocket.component';
import { RocketComponent } from './rocket/rocket.component';
import { ScreenResolutionMessageComponent } from './screen-resolution-message/screen-resolution-message.component';
import { TitleService } from './title.service';
import { TranslatePipe } from './i18n/translate.pipe';

@NgModule({
  declarations: [
    NavigationListComponent,
    NavigationListItemComponent,
    FlyingRocketComponent,
    RocketComponent,
    PlanetComponent,
    LoadingSpinnerComponent,
    ScreenResolutionMessageComponent,
    TranslatePipe,
  ],
  imports: [
    RouterModule,
    CommonModule,
  ],
  exports: [
    NavigationListComponent,
    NavigationListItemComponent,
    FlyingRocketComponent,
    RocketComponent,
    LoadingSpinnerComponent,
    ScreenResolutionMessageComponent,
    TranslatePipe,
  ],
  providers: [
    TitleService,
    PlanetService
  ]
})
export class SharedModule { }
