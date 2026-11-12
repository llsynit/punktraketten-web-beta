import { Injectable } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { BehaviorSubject, Observable, filter, map, take } from 'rxjs';
import { AudioService } from 'src/app/core/audio.service';
import { BackgroundSoundService } from 'src/app/core/background-sound.service';
import { RocketConfig } from '../shared/rocket/models/rocket-config';
@UntilDestroy()
@Injectable()
export class RocketService {

  private _showFlyingRocket$ = new BehaviorSubject<boolean>(false);
  private _rocketConfig$ = new BehaviorSubject<RocketConfig | null>(null);

  constructor(
    private audioService: AudioService,
    private bgSoundService: BackgroundSoundService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        map(() => this.activatedRoute.snapshot),
        map(route => {
          while (route.firstChild) {
            route = route.firstChild;
          }

          return route.data.rocketConfig;
        })
      ).subscribe(config => this._rocketConfig$.next(config));
  }

  public get rocketConfig$() {
    return this._rocketConfig$.asObservable();
  }

  public get showFlyingRocket$(): Observable<boolean> {
    return this._showFlyingRocket$.asObservable();
  }

  public updateRocketConfig(config: RocketConfig) {
    this._rocketConfig$.next(config);
  }

  public launchRocket(delay: number, callback: () => void) {
    const launch = () => {
      this.bgSoundService.pause();
      this._showFlyingRocket$.next(true);
      this.audioService.launchRocket();
      this.audioService.stoppedPlaying$.pipe(take(1), untilDestroyed(this)).subscribe(() => {
        callback();
        this._showFlyingRocket$.next(false);
      });
    };

    if (delay === 0) {
      launch();
    } else {
      setTimeout(launch, delay);
    }
  }
}
