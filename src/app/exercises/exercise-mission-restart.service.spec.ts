import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { of, Subject } from 'rxjs';
import { AudioService } from '../core/audio.service';
import { RobotService } from '../core/robot/robot.service';
import { ExerciseService } from './exercise.service';
import { Exercise } from './models/exercise.model';

describe('ExerciseService mission restart', () => {
  it('publishes instruction audio again for the same exercise after completion', () => {
    const exerciseChanges = new Subject<Exercise | null>();
    const store = jasmine.createSpyObj<Store>('Store', ['select']);
    store.select.and.returnValues(of(null), exerciseChanges);
    const service = new ExerciseService(store, {} as Router, {} as RobotService, {} as AudioService);
    const audio = jasmine.createSpy('instruction audio');
    const subscription = service.audio$.subscribe(audio);
    const exercise = { key: 'only-exercise', audio: 'instruction.mp3' } as Exercise;

    try {
      audio.calls.reset();
      exerciseChanges.next(exercise);
      exerciseChanges.next({ ...exercise });
      exerciseChanges.next(null);
      exerciseChanges.next({ ...exercise });

      expect(audio.calls.allArgs()).toEqual([['instruction.mp3'], ['instruction.mp3']]);
      expect(service.autoplay).toBeTrue();
    } finally {
      subscription.unsubscribe();
      exerciseChanges.complete();
    }
  });
});
