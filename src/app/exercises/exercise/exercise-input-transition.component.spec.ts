import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { FocusService } from '../../core/focus-holder/focus.service';
import { ExerciseService } from '../exercise.service';
import { Exercise } from '../models/exercise.model';
import { ExerciseTypeReadComponent } from '../exercise-types/exercise-read/exercise-type-read.component';
import { ExerciseTypeWriteComponent } from '../exercise-types/exercise-write/exercise-type-write.component';
import { ExerciseComponent } from './exercise.component';

describe('Exercise input across consecutive tasks', () => {
  let fixture: ComponentFixture<ExerciseComponent>;
  let reset: Subject<boolean>;
  let service: { resetExercise$: Subject<boolean>; resetExercise: jasmine.Spy; addSpaceBeforeNumber: (value: string[]) => string[] };

  function exercise(key: string, contentType: Exercise['contentType']): Exercise {
    return {
      key, contentType, answer: 'a',
      showSpaces: false, audio: '', audioText: 'Skriv a', isActive: true,
    } as Exercise;
  }

  beforeEach(async () => {
    reset = new Subject<boolean>();
    service = {
      resetExercise$: reset,
      resetExercise: jasmine.createSpy('resetExercise').and.callFake(() => reset.next(true)),
      addSpaceBeforeNumber: value => value,
    };
    await TestBed.configureTestingModule({
      declarations: [ExerciseComponent, ExerciseTypeReadComponent, ExerciseTypeWriteComponent],
      providers: [
        { provide: ExerciseService, useValue: service },
        { provide: FocusService, useValue: { activateFocusHolder: () => {} } },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
    fixture = TestBed.createComponent(ExerciseComponent);
  });

  for (const type of ['LyssnaSvara', 'Ljud', 'LasSvara', 'LasSvaraGrupp'] as const) {
    it(`clears and focuses the next ${type} task even when the answer stays the same`, fakeAsync(() => {
      fixture.componentRef.setInput('exercise', exercise('first', type));
      fixture.detectChanges();
      tick(0);
      const first = fixture.nativeElement.querySelector('input') as HTMLInputElement;
      expect(document.activeElement).toBe(first);
      first.value = 'old answer';
      first.blur();

      fixture.componentRef.setInput('exercise', exercise('second', type));
      fixture.detectChanges();
      tick(0);
      const next = fixture.nativeElement.querySelector('input') as HTMLInputElement;
      expect(next.value).toBe('');
      expect(document.activeElement).toBe(next);

      next.value = 'new answer';
      tick(1100);
      expect(next.value).toBe('new answer');
      expect(service.resetExercise).not.toHaveBeenCalled();
      fixture.destroy();
    }));
  }

  it('still clears and focuses the same task on an explicit retry', fakeAsync(() => {
    fixture.componentRef.setInput('exercise', exercise('first', 'LyssnaSvara'));
    fixture.detectChanges();
    tick(0);
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = 'wrong answer';
    input.blur();
    reset.next(true);
    tick(0);
    expect(input.value).toBe('');
    expect(document.activeElement).toBe(input);
    fixture.destroy();
  }));
});
