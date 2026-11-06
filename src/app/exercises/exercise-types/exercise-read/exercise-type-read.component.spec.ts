import { ComponentFixture, TestBed } from "@angular/core/testing";
import { of } from "rxjs";
import { ExerciseService } from "../../exercise.service";
import { ExerciseTypeReadComponent } from "./exercise-type-read.component";

describe('ExerciseTypeRead', () => {
  let component: ExerciseTypeReadComponent;
  let fixture: ComponentFixture<ExerciseTypeReadComponent>;
  let inputElement: HTMLInputElement;

  beforeEach(async () => {

    const exerciseServiceMock = {
      nexExercise: () => { },
      resetExercise$: of(null),
      addSpaceBeforeNumber: () => { },
    }

    await TestBed.configureTestingModule({
      declarations: [],
      providers: [
        {
          provide: ExerciseService,
          useValue: exerciseServiceMock,
        },
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(ExerciseTypeReadComponent);
    component = fixture.componentInstance;
    inputElement = fixture.nativeElement.querySelector('input');
    component.answerElement = {
      nativeElement: jasmine.createSpyObj('nativeElement', ['focus'])
    };
    component.question = "the question";
    component.answer = "the answer";

  });

  it('should be defined', () => {
    expect(component).toBeDefined();
    expect(inputElement).toBeDefined();
  });

  it('should trigger event on enter"', () => {
    const spy = spyOn(component, 'onSubmit')
    inputElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'enter' }));
    fixture.detectChanges();
    expect(spy).toHaveBeenCalled();
  });

  it('should bubble event with correct answer"', () => {
    component.answer = "comp";
    const spy = spyOn(component.answered, 'emit')
    inputElement.value = "comp";
    inputElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'enter' }));
    fixture.detectChanges();
    expect(spy).toHaveBeenCalledWith(true);
  });

  it('should be correct answer"', () => {
    component.answer = "test";
    expect(component.correctAnswer("test")).toBeTruthy();

    component.answer = "1";
    expect(component.correctAnswer("1")).toBeTruthy();
  });

  it('should be incorrect answer"', () => {
    component.answer = "tezt";
    expect(component.correctAnswer("test")).toBeFalsy();

    component.answer = "2";
    expect(component.correctAnswer("1")).toBeFalsy();
  });

});
