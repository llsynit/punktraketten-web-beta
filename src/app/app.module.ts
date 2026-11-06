import { CommonModule } from '@angular/common';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule, Title } from '@angular/platform-browser';
import { NgxsReduxDevtoolsPluginModule } from '@ngxs/devtools-plugin';
import { NgxsRouterPluginModule, RouterStateSerializer } from '@ngxs/router-plugin';
import { NgxsModule } from '@ngxs/store';
import { environment } from 'src/environments/environment';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CoreModule } from './core/core.module';
import { ContentRepository } from './home/content.repository';
import { HomeLocationComponent } from './home/home-location.component';
import { StudentContentFacade } from './home/state/student-content.facade';
import { StudentContentState } from './home/state/student-content.state';
import { LearnModule } from './learn/learn.module';
import { NotFoundComponent } from './not-found/not-found.component';
import { CustomRouterStateSerializer } from './router/custom-router-state-serializer';
import { SharedModule } from './shared/shared.module';
import { StartLocationComponent } from './start/start-location.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeLocationComponent,
    StartLocationComponent,
	NotFoundComponent,
  ],
  bootstrap: [
    AppComponent
  ],
  imports: [
    NgxsModule.forRoot([StudentContentState]),
    NgxsRouterPluginModule.forRoot(),
    NgxsReduxDevtoolsPluginModule.forRoot({
      disabled: environment.production
    }),
    BrowserModule,
    AppRoutingModule,
    CoreModule,
    LearnModule,
    SharedModule,
    CommonModule,
  ],
  providers: [
    Title,
    ContentRepository,
    StudentContentFacade,
    {
      provide: RouterStateSerializer,
      useClass: CustomRouterStateSerializer
    },
    provideHttpClient(withInterceptorsFromDi())
  ]
})
export class AppModule { }
