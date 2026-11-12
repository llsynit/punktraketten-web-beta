import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { PUNKTRAKETTEN_INTRO_AUDIO } from '../core/audio.service';
import { RobotService } from '../core/robot/robot.service';
import { RocketService } from '../core/rocket.service';

@Component({
    selector: 'start-location',
    templateUrl: './start-location.component.html',
    styleUrls: ['./start-location.component.scss'],
    standalone: false
})
export class StartLocationComponent implements AfterViewInit {

  @ViewChild('startButton') startButton: ElementRef;

  private introBlocked = false;
  private starting = false;

  constructor(
    private router: Router,
    private robotService: RobotService,
    private rocketService: RocketService,
  ) {}

  ngAfterViewInit(): void {
    if (this.startButton) {
      setTimeout(() => {
        this.startButton.nativeElement.focus();
        if (!this.starting) {
          void this.robotService.startTalking(PUNKTRAKETTEN_INTRO_AUDIO, () => {
            this.introBlocked = true;
          });
        }
      }, 0);
    }
  }

  public start() {
    if (this.starting) {
      return;
    }

    this.starting = true;
    this.rocketService.launchRocket(0, () => {
      void this.router.navigateByUrl('/ovningar/rombasen').then(navigated => {
        if (navigated && this.introBlocked) {
          this.introBlocked = false;
          void this.robotService.startTalking(PUNKTRAKETTEN_INTRO_AUDIO);
        }
      }).finally(() => {
        this.starting = false;
      });
    });
  }
}
