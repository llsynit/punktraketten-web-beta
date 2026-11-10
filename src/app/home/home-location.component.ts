import { AfterViewInit, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { Observable, filter } from 'rxjs';
import { AudioService } from '../core/audio.service';
import { BackgroundSoundService } from '../core/background-sound.service';
import { DELAY_CONSTANTS } from '../core/constants/delay.constant';
import { RobotService } from '../core/robot/robot.service';
import { RocketService } from '../core/rocket.service';
import { RouterService } from '../core/router.service';
import { SubjectModel } from './models/subject.model';
import { StudentContentFacade } from './state/student-content.facade';
import { StudentContentQueries } from './state/student-content.queries';

@Component({
  templateUrl: './home-location.component.html',
  standalone: false
})
export class HomeLocationComponent implements AfterViewInit, OnDestroy, OnInit {
  public subjects$: Observable<SubjectModel[]> = inject(Store).select(StudentContentQueries.subjects());
  public synced$: Observable<boolean> = inject(Store).select(StudentContentQueries.synced());
  public error$: Observable<boolean> = inject(Store).select(StudentContentQueries.error());

  private readonly spaceStationSound = 'assets/audio/backgrounds/spacestation-bg.aac';
  private readonly robotIntroSrc = 'assets/audio/exxi/punktraketen-intro.mp3';
  private audioTimeout?: ReturnType<typeof setTimeout>;

  constructor(
    private bgSoundService: BackgroundSoundService,
    private robotService: RobotService,
    private router: Router,
    private audioService: AudioService,
    private rocketService: RocketService,
    private routerService: RouterService,
    private studentContentFacade: StudentContentFacade,
  ) {}

  ngOnInit(): void {
    this.studentContentFacade.loadStudentContent();

    const previousUrl = this.routerService.previousUrl;
    if (previousUrl === '/' || previousUrl.startsWith('/start')) {
      this.audioService.audioAllowed.then(audioAllowed => {
        if (!audioAllowed) {
          this.router.navigate(['start'], {
            queryParams: { previousUrl: this.router.url },
            skipLocationChange: true
          });
        } else {
          this.audioTimeout = setTimeout(
            () => this.robotService.startTalking(this.robotIntroSrc),
            DELAY_CONSTANTS.pageIntroAudio
          );
        }
      });
    }

    this.rocketService.showFlyingRocket$
      .pipe(filter(show => show))
      .subscribe(() => {
        if (this.audioTimeout) {
          clearTimeout(this.audioTimeout);
        }
      });
  }

  ngAfterViewInit(): void {
    this.bgSoundService.play(this.spaceStationSound);
  }

  ngOnDestroy(): void {
    this.bgSoundService.pause();
    if (this.audioTimeout) {
      clearTimeout(this.audioTimeout);
    }
  }
}
