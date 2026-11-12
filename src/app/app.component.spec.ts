import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA, Renderer2 } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { RouterState, RouterStateSerializer } from '@ngxs/router-plugin';
import { provideStore } from '@ngxs/store';
import { of } from 'rxjs';
import { AppComponent } from './app.component';
import { AudioService } from './core/audio.service';
import { FocusService } from './core/focus-holder/focus.service';
import { NavigationService } from './core/navigation/navigation.service';
import { RobotService } from './core/robot/robot.service';
import { RocketService } from './core/rocket.service';
import { ContentRepository } from './home/content.repository';
import { StudentContentFacade } from './home/state/student-content.facade';
import { StudentContentState } from './home/state/student-content.state';
import { CustomRouterStateSerializer } from './router/custom-router-state-serializer';
import { TitleService } from './shared/title.service';

describe('App', () => {
  let component: AppComponent;
  let fixture: ComponentFixture<AppComponent>;

  beforeEach(async () => {
    const studentContentFacadeMock = {
      loadExercises: () => {},
    };

    const contentRepositoryMock = {
      getContentTree: () => of([]),
      getRootExerciseNodes: () => of([]),
    };

    const titleServiceMock = {
      setTitle: () => {},
    };

    const rocketServiceMock = {
      launchRocket: () => {},
      updateRocketConfig: () => {},
    };

    const navigationServiceMock = {};
    const audioServiceMock = {};
    const robotServiceMock = {};
    const focusServiceMock = {
      activateFocusHolder: () => {},
    };

    const renderer = jasmine.createSpyObj<Renderer2>('renderer', [
      'addClass',
      'removeClass',
      'listen',
    ]);

    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      // Isolated component test: child component templates are not compiled here.
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: Renderer2, useValue: renderer },
        { provide: ActivatedRoute, useValue: { params: of() } },
        { provide: StudentContentFacade, useValue: studentContentFacadeMock },
        { provide: ContentRepository, useValue: contentRepositoryMock },
        { provide: TitleService, useValue: titleServiceMock },
        { provide: RocketService, useValue: rocketServiceMock },
        { provide: AudioService, useValue: audioServiceMock },
        { provide: RobotService, useValue: robotServiceMock },
        { provide: NavigationService, useValue: navigationServiceMock },
        { provide: FocusService, useValue: focusServiceMock },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
        { provide: RouterStateSerializer, useClass: CustomRouterStateSerializer },
        provideStore([StudentContentState, RouterState]),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should display correct title', () => {
    expect(component.title).toBe('Punktraketten');
  });
});
