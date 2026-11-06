import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ExerciseService } from '../../exercise.service';
import { BrailleOptionsPipe } from '../../pipes/exercise-braille-options.pipe';
import { TextOptionsPipe } from '../../pipes/exercise-text-options.pipe';
import { SelectAnswerComponent } from '../select-answer.component';
import { ExerciseTypeBooleanComponent } from './exercise-type-boolean.component';


describe('ExerciseTypeBooleanComponent', () => {
  let component: ExerciseTypeBooleanComponent;
  let fixture: ComponentFixture<ExerciseTypeBooleanComponent>;

  beforeEach(async () => {
    const exerciseServiceMock = {
      nexExercise: () => { },
      resetExercise$: of(null),
      setHasPlayedAudio: () => { },
      addSpaceBeforeNumber: () => { },
    }

    await TestBed.configureTestingModule({
      declarations: [ExerciseTypeBooleanComponent, SelectAnswerComponent, TextOptionsPipe, BrailleOptionsPipe],
      providers: [
        {
          provide: ExerciseService,
          useValue: exerciseServiceMock,
        },
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ExerciseTypeBooleanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be defined', () => {
    expect(component).toBeDefined();
  });

  it('uses Norwegian text and braille for the negative answer', () => {
    component.isAnswerTrue = false;

    expect(component.options[1].text).toBe('nei');
    expect(component.options[1].unicode).toBe('&#10269;&#10257;&#10250;');
    expect(component.isCorrect(1)).toBe(true);
  });

});
