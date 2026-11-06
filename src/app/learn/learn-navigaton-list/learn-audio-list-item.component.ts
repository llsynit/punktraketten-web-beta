import { Component, Input } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { filter, take } from 'rxjs';
import { AudioService } from 'src/app/core/audio.service';
import { RobotService } from 'src/app/core/robot/robot.service';
import { LearnItemContentModel } from '../models/learn-item-content.model';

@UntilDestroy()
@Component({
    selector: 'app-learn-audio-list-item',
    templateUrl: './learn-audio-list-item.component.html',
    standalone: false
})
export class LearnAudioListItemComponent {

  @Input()
  public name: string;

  @Input()
  public learnItem: LearnItemContentModel;

  @Input()
  public currentlyPlaying: string | null;

  public playEndingAudio: boolean = false;

  constructor(private audioService: AudioService, private robotService: RobotService) {
  }

  public toggleAudio() {
    this.playEndingAudio = false;

    if (this.isPlaying) {
      this.audioService.pause();
    } else {
      this.playEndingAudio = true;

      if (this.learnItem.robotAnimation === 'talk') {
        this.robotService.startTalking(this.learnItem.audio);

        if (this.learnItem.endingAnimation || this.learnItem.endingAudio) {
          this.audioService.stoppedPlaying$.pipe(
            filter(() => this.playEndingAudio),
            take(1),
            untilDestroyed(this),
          ).subscribe(() => this.triggerSoundEffect(this.learnItem.endingAnimation, this.learnItem.endingAudio));
        }
      } else {
        this.triggerSoundEffect(this.learnItem.robotAnimation, this.learnItem.audio);
      }
    }
  }

  public triggerSoundEffect(animation: string, audio: string = "") {
    switch (animation) {
      case 'correct': {
        this.robotService.correct();
        break;
      }
      case 'incorrect': {
        this.robotService.incorrect();
        break;
      }
      case 'achievement': {
        this.robotService.triggerAchievement();
        break;
      }
      default: {
        this.audioService.toggleAudio(audio, this.learnItem.audioDuration);
        break;
      }
    }
  }

  public get isPlaying() {
    return this.currentlyPlaying === this.learnItem.audio ||
      this.currentlyPlaying?.includes(`/${this.learnItem.endingAnimation}`) ||
      this.currentlyPlaying === this.learnItem.endingAudio;
  }
}
