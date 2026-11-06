import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { AudioService } from '../core/audio.service';
import { NavigationService } from '../core/navigation/navigation.service';
import { RobotService } from '../core/robot/robot.service';
import { ExerciseService } from '../exercises/exercise.service';
import { FeedbackMissionComponent } from './feedback-mission.component';

describe('FeedbackMissionComponent restart', () => {
  const firstUrl = '/ovningar/planet/omrade/oppdrag/oppgave-b';
  let component: FeedbackMissionComponent;
  let store: jasmine.SpyObj<Store>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(() => {
    store = jasmine.createSpyObj<Store>('Store', ['selectSnapshot']);
    router = jasmine.createSpyObj<Router>('Router', ['navigate', 'navigateByUrl']);
    router.navigateByUrl.and.returnValue(Promise.resolve(true));
    TestBed.configureTestingModule({
      providers: [
        FeedbackMissionComponent,
        { provide: Store, useValue: store },
        { provide: Router, useValue: router },
        { provide: ExerciseService, useValue: {} },
        { provide: NavigationService, useValue: {} },
        { provide: RobotService, useValue: {} },
        { provide: AudioService, useValue: {} },
      ],
    });
    component = TestBed.inject(FeedbackMissionComponent);
  });

  it('navigates directly on each restart and cancels the link default action', () => {
    store.selectSnapshot.and.returnValue(firstUrl);
    const event = new MouseEvent('click', { cancelable: true });
    const stop = spyOn(event, 'stopPropagation');

    component.restartMission(event);
    component.restartMission(new MouseEvent('click', { cancelable: true }));

    expect(event.defaultPrevented).toBeTrue();
    expect(stop).toHaveBeenCalled();
    expect(router.navigateByUrl.calls.allArgs()).toEqual([[firstUrl], [firstUrl]]);
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('stays on completion if no first exercise can be resolved', () => {
    store.selectSnapshot.and.returnValue(null);
    component.restartMission(new MouseEvent('click', { cancelable: true }));
    expect(router.navigateByUrl).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
