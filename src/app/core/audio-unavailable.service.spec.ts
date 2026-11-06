import { fakeAsync, flushMicrotasks, tick } from '@angular/core/testing';
import { NavigationStart, Router } from '@angular/router';
import { Subject, of } from 'rxjs';
import { Store } from '@ngxs/store';
import { ExerciseService } from '../exercises/exercise.service';
import { AudioService } from './audio.service';
import { RobotService } from './robot/robot.service';

describe('Audio playback without a recording', () => {
  let service: AudioService;
  let events: Subject<NavigationStart>;
  let audio: HTMLAudioElement;
  let play: jasmine.Spy;

  beforeEach(() => {
    events = new Subject<NavigationStart>();
    play = jasmine.createSpy('play');
    audio = { play, pause: jasmine.createSpy('pause'), currentTime: 0 } as unknown as HTMLAudioElement;
    spyOn(window, 'Audio').and.returnValue(audio);
    service = new AudioService({ events } as unknown as Router);
  });

  it('finishes missing feedback after the caller subscribes', fakeAsync(() => {
    play.and.callFake(() => Promise.reject({ name: 'NotSupportedError' }));
    service.playCorrectSound();
    const finished = jasmine.createSpy('finished');
    service.stoppedPlaying$.subscribe(finished);
    flushMicrotasks();
    tick();
    expect(finished).toHaveBeenCalledTimes(1);
    expect(service.currentlyPlaying$.value).toBeNull();
  }));

  it('advances after a correct answer when the reward recording is missing', fakeAsync(() => {
    play.and.callFake(() => Promise.reject({ name: 'NotSupportedError' }));
    const robot = new RobotService(service);
    const store = { select: () => of(null) } as unknown as Store;
    const exercises = new ExerciseService(store, {} as Router, robot, service);
    const next = spyOn(exercises, 'nextExercise');
    exercises.giveFeedback(true);
    flushMicrotasks();
    tick();
    expect(next).toHaveBeenCalledTimes(1);
  }));

  it('finishes an empty recording asynchronously', fakeAsync(() => {
    void service.play('');
    const finished = jasmine.createSpy('finished');
    service.stoppedPlaying$.subscribe(finished);
    tick();
    expect(finished).toHaveBeenCalledTimes(1);
    expect(play).not.toHaveBeenCalled();
  }));

  it('does not let an earlier failure stop a newer recording', fakeAsync(() => {
    let reject: (reason: unknown) => void = () => {};
    play.and.returnValue(new Promise<void>((resolve, rejectPromise) => { reject = rejectPromise; }));
    void service.play('missing.wav');
    play.and.returnValue(Promise.resolve());
    void service.play('available.wav');
    const finished = jasmine.createSpy('finished');
    service.stoppedPlaying$.subscribe(finished);
    reject({ name: 'NotSupportedError' });
    flushMicrotasks();
    tick();
    expect(finished).not.toHaveBeenCalled();
    expect(service.currentlyPlaying$.value).toBe('available.wav');
  }));

  it('keeps successful audio playing until it ends', fakeAsync(() => {
    play.and.returnValue(Promise.resolve());
    void service.play('available.wav');
    const finished = jasmine.createSpy('finished');
    service.stoppedPlaying$.subscribe(finished);
    flushMicrotasks();
    tick();
    expect(finished).not.toHaveBeenCalled();
    expect(service.currentlyPlaying$.value).toBe('available.wav');
    audio.onended!.call(audio, new Event('ended'));
    expect(finished).toHaveBeenCalledTimes(1);
  }));

  it('does not start the talking animation for missing audio', fakeAsync(() => {
    play.and.callFake(() => Promise.reject({ name: 'NotSupportedError' }));
    const robot = new RobotService(service);
    const talking: boolean[] = [];
    robot.isTalking$.subscribe(value => talking.push(value));
    void robot.startTalking('missing.wav');
    flushMicrotasks();
    tick();
    expect(talking).not.toContain(true);
    expect(talking).toContain(false);
  }));
});
