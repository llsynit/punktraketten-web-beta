import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { NgxsModule } from '@ngxs/store';
import { of } from 'rxjs';
import { AudioService } from 'src/app/core/audio.service';
import { FocusService } from 'src/app/core/focus-holder/focus.service';
import { NavigationService } from 'src/app/core/navigation/navigation.service';
import { ContentRepository } from 'src/app/home/content.repository';
import { StudentContentState } from 'src/app/home/state/student-content.state';
import { ExerciseLocation } from '../exercise.location';
import { ExerciseService } from '../exercise.service';
import { ExerciseComponent } from './exercise.component';

describe('Excercise', () => {
  let component: ExerciseComponent;
  let fixture: ComponentFixture<ExerciseComponent>;

  beforeEach(() => {
    const audioServiceMock = {
      currentlyPlaying$: of(null),
      play: () => { },
      pause: () => { },
    };

    const activatedRouteMock = {
      params: of({
        exercise: 'testar-en-ovning',
      }),
    };

    const contentRepositoryMock = {
      getContentTree: () => of([]),
      getRootExerciseNodes: () => of([]),
    }

    let navigationServiceSpy: jasmine.SpyObj<NavigationService>;
    navigationServiceSpy = jasmine.createSpyObj('NavigationService', [
      'setPageNotFound',
    ]);

    const exerciseServiceMock = {
      nexExercise: () => { },
      resetExercise$: of(null),
    }

    const focusServiceMock = {
      activateFocusHolder: () => { },
    }


    TestBed.configureTestingModule({
      imports: [RouterTestingModule, NgxsModule.forRoot([StudentContentState])],
      declarations: [ExerciseLocation],
      providers: [
        {
          provide: NavigationService,
          useValue: navigationServiceSpy,
        },
        {
          provide: AudioService,
          useValue: audioServiceMock,
        },
        {
          provide: ActivatedRoute,
          useValue: activatedRouteMock,
        },
        {
          provide: ExerciseService,
          useValue: exerciseServiceMock,
        },
        {
          provide: ContentRepository,
          useValue: contentRepositoryMock,
        },
        {
          provide: FocusService,
          useValue: focusServiceMock,
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExerciseComponent);
    component = fixture.componentInstance;
    component.exercise = {
      key: '0',
      contentType: 'JaEllerNej',
      audioText: 'Test',
      audio: 'test.mp3',
      isActive: true,
    };
    fixture.detectChanges();
  });

  it('exercise values should be correct', () => {
    expect(component.exercise).toEqual({
      key: '0',
      contentType: 'JaEllerNej',
      audioText: 'Test',
      audio: 'test.mp3',
      isActive: true,
    });
  });
});
