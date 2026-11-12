import { Injectable } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { BehaviorSubject, Subject, take } from 'rxjs';
import { AudioService } from '../audio.service';

@UntilDestroy()
@Injectable()
export class RobotService {

  private _correct$ = new Subject<void>();
  private _incorrect$ = new Subject<void>();
  private _achievement$ = new Subject<void>();
  private _isTalking$ = new Subject<boolean>();
  private _hideShadow$ = new BehaviorSubject<boolean>(false);

  constructor(private audioService: AudioService) { }

  public get correctAnswer$() {
    return this._correct$.asObservable();
  }

  public get incorrectAnswer$() {
    return this._incorrect$.asObservable();
  }

  public get achievement$() {
    return this._achievement$.asObservable();
  }

  public get isTalking$() {
    return this._isTalking$.asObservable();
  }

  public get hideShadow$() {
    return this._hideShadow$.asObservable();
  }

  public updateHideShadow(hide: boolean) {
    this._hideShadow$.next(hide);
  }

  public correct() {
    this._correct$.next();
    this.audioService.playCorrectSound();
  }

  public incorrect() {
    this._incorrect$.next();
    this.audioService.playIncorrectSound();
  }

  public triggerAchievement() {
    this._achievement$.next();
    this.audioService.missionComplete();
  }

  public startTalking(source: string, onAutoplayBlocked?: () => void) {
    return this.audioService.play(source, undefined, onAutoplayBlocked).then(played => {
      if (played === false) {
        this.stopTalking();
        return false;
      }
      this._isTalking$.next(true);

      this.audioService.stoppedPlaying$.pipe(
        take(1),
        untilDestroyed(this)
      ).subscribe(() => this.stopTalking());

      return true;
    }).catch(error => error.name !== 'NotAllowedError');
  }

  public stopTalking() {
    this._isTalking$.next(false);
  }
}
