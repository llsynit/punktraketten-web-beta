import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { AudioService } from '../core/audio.service';
import { DELAY_CONSTANTS } from '../core/constants/delay.constant';
import { RobotService } from '../core/robot/robot.service';
import { RouterService } from '../core/router.service';
import { LearnItemModel } from './models/learn-item.model';
import { LearnSectionModel } from './models/learn-section.model';
import { LearnContentQueries } from './state/learn-content.queries';

@Component({
    templateUrl: './learn-location.component.html',
    standalone: false
})
export class LearnLocationComponent implements OnInit, OnDestroy {

  sections$: Observable<(LearnSectionModel | LearnItemModel)[]> = inject(Store).select(LearnContentQueries.sections());

  private readonly testStationIntro = "assets/audio/exxi/teststationen-intro.wav";
  private audioTimeout: number;

  constructor(private robotService: RobotService, private router: Router, private routerService: RouterService, private audioService: AudioService) { }

  ngOnInit() {
    const url = this.router.url;
    const previousUrl = this.routerService.previousUrl;

    if (!previousUrl.startsWith('/teststationen') || previousUrl === url) {
      this.audioService.audioAllowed.then(audioAllowed => {
        if (!audioAllowed) {
          this.router.navigate(['start'], { queryParams: { previousUrl: this.router.url }, skipLocationChange: true });
        } else {
          this.audioTimeout = setTimeout(() => this.robotService.startTalking(this.testStationIntro), DELAY_CONSTANTS.pageIntroAudio);
        }
      })
    }
  }

  ngOnDestroy() {
    clearTimeout(this.audioTimeout);
  }

}
