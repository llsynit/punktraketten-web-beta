import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngxs/store';
import { filter, take } from 'rxjs';
import { AudioService } from '../core/audio.service';
import { DELAY_CONSTANTS } from '../core/constants/delay.constant';
import { NavigationService } from '../core/navigation/navigation.service';
import { RobotService } from '../core/robot/robot.service';
import { ExerciseService } from '../exercises/exercise.service';
import { StudentContentQueries } from '../home/state/student-content.queries';

@UntilDestroy()
@Component({
  selector: 'app-feedback-mission',
  templateUrl: './feedback-mission.component.html',
  styleUrls: ['./feedback-mission.component.scss'],
  standalone: false
})
export class FeedbackMissionComponent implements OnInit {

  private readonly missionCompletedAudio = 'assets/audio/exxi/625_Bra_jobba_osv.mp3';
  private canTalk: boolean = true;

  constructor(
    private exerciseService: ExerciseService,
    private router: Router,
    private store: Store,
    private navigationService: NavigationService,
    private robotService: RobotService,
    private audioService: AudioService,
  ) {
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.robotService.triggerAchievement();

      this.audioService.stoppedPlaying$.pipe(
        take(1),
        filter(() => this.canTalk),
        untilDestroyed(this)
      ).subscribe(() => this.robotService.startTalking(this.missionCompletedAudio));
    }, DELAY_CONSTANTS.robotAnimationOnPageLoad);
  }

  public restartMission(e: Event) {
    e.preventDefault();
    e.stopPropagation();
    const url = this.store.selectSnapshot(StudentContentQueries.restartMissionUrl());
    if (url) {
      this.canTalk = false;
      void this.router.navigateByUrl(url);
    }
  }

  public changeArea(e: Event) {
    e.preventDefault();
    e.stopPropagation();
    this.canTalk = false;
    this.navigationService.changeArea();
  }

  public quit(e: Event) {
    e.preventDefault();
    e.stopPropagation();
    this.canTalk = false;
    this.exerciseService.quitExercise();
  }
}