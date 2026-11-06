import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngxs/store';
import { BehaviorSubject, Subject, distinctUntilChanged, filter, take } from 'rxjs';
import { AudioService } from '../core/audio.service';
import { DELAY_CONSTANTS } from '../core/constants/delay.constant';
import { UNICODE_CONSTANTS } from '../core/constants/unicode.constant';
import { RobotService } from '../core/robot/robot.service';
import { StudentContentQueries } from '../home/state/student-content.queries';
import { ExerciseTypeSound } from './models/exercise-type-sound';
import { Exercise } from './models/exercise.model';

@UntilDestroy()
@Injectable()
export class ExerciseService {
  public currentExerciseSlug: string;
  public nextExerciseSlug: string | null;
  public audio$: BehaviorSubject<string> = new BehaviorSubject<string>('');
  public sound$: BehaviorSubject<string> = new BehaviorSubject<string>('');

  private _resetExercise$: Subject<boolean> = new Subject<boolean>();
  private _autoplay: boolean = false;

  constructor(
    private state$: Store,
    private router: Router,
    private robotService: RobotService,
    private audioService: AudioService
  ) {
    this.state$.select(StudentContentQueries.nextExerciseSlug())
      .pipe(
        untilDestroyed(this),
      )
      .subscribe((key) => this.nextExerciseSlug = key);

    this.state$.select(StudentContentQueries.currentExercise())
      .pipe(
        distinctUntilChanged((previous, current) => previous?.key === current?.key),
        filter((exercise): exercise is Exercise => !!exercise),
        untilDestroyed(this)
      )
      .subscribe(exercise => {
        this._autoplay = true;
        this.currentExerciseSlug = exercise.key;

        // Publish the exercise sound before the instruction audio. The
        // audio button subscribes to audio$ and may start playback immediately.
        if (exercise.contentType === 'Ljud') {
          const soundExercise = exercise as ExerciseTypeSound;
          this.sound$.next(soundExercise.sound ?? '');
        } else {
          this.sound$.next('');
        }

        this.audio$.next(exercise.audio ?? '');
      });
  }

  public get autoplay(): boolean {
    return this._autoplay;
  }

  public nextExercise() {
    const rawUrl = this.router.routerState.snapshot.url;
    const url = rawUrl.split('?')[0].split('#')[0];
    const parts = url.split('/').filter(Boolean);

    if (parts.length === 0) {
      this.router.navigate(['/']);
      return;
    }

    if (this.nextExerciseSlug) {
      parts[parts.length - 1] = this.nextExerciseSlug;
      this.router.navigate(['/' + parts.join('/')]);
      return;
    }

    parts[parts.length - 1] = 'slut';
    this.router.navigate(['/' + parts.join('/')]);
  }

  public quitExercise(): void {
    const parentUrl = this.state$.selectSnapshot(StudentContentQueries.parentPathUrl());
    this.router.navigate([parentUrl]);
  }

  private get audio() {
    return this.audio$.getValue();
  }

  private get sound() {
    return this.sound$.getValue();
  }

  public resetExercise() {
    this._resetExercise$.next(true);
  }

  public get resetExercise$() {
    return this._resetExercise$.asObservable();
  }

  public giveFeedback(isCorrect: boolean) {
    if (isCorrect) {
      this.robotService.correct();
    } else {
      this.robotService.incorrect();
    }

    this.audioService.stoppedPlaying$
      .pipe(
        take(1),
        untilDestroyed(this),
      )
      .subscribe(() => {
        if (isCorrect) {
          this.nextExercise();
        } else {
          setTimeout(() => {
            this.resetExercise();
            this.robotService.startTalking(this.audio).then(() => {
              this.robotService.isTalking$
                .pipe(
                  filter((isTalking) => !isTalking),
                  take(1),
                  filter(() => !!this.sound),
                  untilDestroyed(this)
                )
                .subscribe(() => {
                  setTimeout(() => this.audioService.play(this.sound), DELAY_CONSTANTS.soundExercise);
                });
            });
          }, DELAY_CONSTANTS.repeatExerciseAudio);
        }
      });
  }

  public getFormattedString(exerciseContent: string) {
    let contentArray = exerciseContent.split('');

    const formatted = contentArray.reduce((acc, curr, i) => {
      acc.push(curr);

      if (i + 1 < contentArray.length && !(!isNaN(parseInt(curr)) && !isNaN(parseInt(contentArray[i + 1])))) {
        acc.push('\xa0');
      }

      return acc;
    }, [] as string[]);

    return formatted;
  }

  public getFormattedUnicode(exerciseContent: string) {
    let contentArray = exerciseContent.split(/(?<=;)/);

    const formatted = contentArray.reduce((acc, curr, i) => {
      acc.push(curr);

      if (i + 1 < contentArray.length && curr !== UNICODE_CONSTANTS.numberCharacter && !this.isUnicodeNumber(contentArray[i + 1])) {
        acc.push('\xa0');
      }

      return acc;
    }, [] as string[]);

    return formatted;
  }

  public addSpaceBeforeNumber(question: string[]) {
    let firstIntInNumber = true;

    return question.reduce((acc, curr) => {
      let isNumber = !isNaN(parseInt(curr));

      if (isNumber && firstIntInNumber) {
        acc.push('\xa0');
      }

      acc.push(curr);
      firstIntInNumber = !isNumber;

      return acc;
    }, [] as string[]);
  }

  private isUnicodeNumber(unicode: string) {
    return UNICODE_CONSTANTS.numbers.includes(unicode);
  }
}