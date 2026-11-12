import { appAssetPath } from './app-asset-path';
import { Injectable } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { BehaviorSubject, Subject, filter, fromEvent } from 'rxjs';

export const PUNKTRAKETTEN_INTRO_AUDIO = 'assets/audio/exxi/punktraketten-intro.mp3';

@UntilDestroy()
@Injectable()
export class AudioService {
  private audio: HTMLAudioElement = new Audio();
  currentlyPlaying$ = new BehaviorSubject<string | null>(null);
  private _stoppedPlaying$ = new Subject<void>;
  private readonly playbackEnded = new Subject<string>();
  public readonly playbackEnded$ = this.playbackEnded.asObservable();

  private correctUrl: string = '/assets/audio/correct.mp3';
  private inCorrectUrl: string = '/assets/audio/incorrect.aac';
  private missionCompletedUrl: string = '/assets/audio/achievement.aac';
  private rocketUrl: string = "/assets/audio/rocket.aac";
  private limitedLengthTimeout: number;
  private playbackId = 0;

  constructor(private router: Router) {
    this.audio.onended = () => {
      const source = this.currentlyPlaying$.value;
      clearTimeout(this.limitedLengthTimeout);
      this.audio.pause();
      this._stoppedPlaying$.next();
      this.currentlyPlaying$.next(null);
      if (source) {
        this.playbackEnded.next(source);
      }
    };

    this.router.events
      .pipe(
        filter(
          (event): event is NavigationStart => event instanceof NavigationStart
        ),
        untilDestroyed(this)
      )
      .subscribe(() => this.pause());

    fromEvent<KeyboardEvent>(document, 'keydown').pipe(
      filter(event => event.key === 'Escape' && !event.defaultPrevented),
      filter(() => this.currentlyPlaying$.value === PUNKTRAKETTEN_INTRO_AUDIO),
      untilDestroyed(this)
    ).subscribe(event => {
      event.preventDefault();
      this.pause();
    });
  }

  async play(
    source: string,
    limitedLength?: number,
    onAutoplayBlocked?: () => void,
  ): Promise<boolean> {
    this.pause();
    const playbackId = this.playbackId;

    if (!source) {
      this.finishUnavailablePlayback(playbackId);
      return false;
    }

    this.audio.src = appAssetPath(source);
    this.audio.currentTime = 0;
    try {
      await this.audio.play();
      if (playbackId !== this.playbackId) {
        return false;
      }
      this.currentlyPlaying$.next(source);
      if (limitedLength) {
        this.limitedLengthTimeout = setTimeout(() => this.pause(), limitedLength);
      }
      return true;
    } catch (error: any) {
      if (playbackId === this.playbackId && error?.name !== 'AbortError') {
        if (error?.name === 'NotAllowedError' && onAutoplayBlocked) {
          onAutoplayBlocked();
        } else {
          console.warn('Audio unavailable:', source, error?.name);
        }
        this.finishUnavailablePlayback(playbackId);
      }
      return false;
    }
  }

  private finishUnavailablePlayback(playbackId: number): void {
    // Allow callers to subscribe before reporting a missing recording as finished.
    setTimeout(() => {
      if (playbackId === this.playbackId) {
        this.pause();
      }
    }, 0);
  }

  pause(): void {
    ++this.playbackId;
    clearTimeout(this.limitedLengthTimeout);
    this.audio.pause();
    this.currentlyPlaying$.next(null);
    this._stoppedPlaying$.next();
  }

  public playCorrectSound() {
    this.play(this.correctUrl);
  }

  public playIncorrectSound() {
    this.play(this.inCorrectUrl);
  }

  public missionComplete() {
    this.play(this.missionCompletedUrl);
  }

  public launchRocket() {
    this.play(this.rocketUrl);
  }

  public toggleAudio(source: string, limitedLength?: number) {
    if (this.currentlyPlaying$.getValue() === source) {
      this.pause();
    } else {
      this.play(source, limitedLength);
    }
  }

  public get stoppedPlaying$() {
    return this._stoppedPlaying$.asObservable();
  }

  public get audioAllowed() {
    this.audio.src = '';
    return this.audio.play().catch(error => error.name !== 'NotAllowedError');
  }
}
