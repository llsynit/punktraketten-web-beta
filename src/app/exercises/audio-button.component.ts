import { Component, OnInit } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { filter, take, tap } from 'rxjs';
import { AudioService } from '../core/audio.service';
import { DELAY_CONSTANTS } from '../core/constants/delay.constant';
import { RobotService } from '../core/robot/robot.service';
import { ExerciseService } from './exercise.service';

@UntilDestroy()
@Component({
    selector: 'audio-button-component',
    templateUrl: './audio-button.component.html',
    standalone: false
})
export class AudioButtonComponent implements OnInit {

  public sound: string;
  public audio: string;

  constructor(private exerciseService: ExerciseService, private robotService: RobotService, private audioService: AudioService) { }

  ngOnInit(): void {
    this.exerciseService.audio$.pipe(
      tap((audio) => this.audio = audio),
      filter(() => this.exerciseService.autoplay && this.audio !== ""),
      untilDestroyed(this)
    ).subscribe(() => this.playInstruction());

    this.exerciseService.sound$.pipe(
      untilDestroyed(this)
    ).subscribe((sound) => this.sound = sound);
  }

  public playInstruction(): void {
    this.robotService.startTalking(this.audio).then(() => {
      this.robotService.isTalking$.pipe(
        filter((isTalking) => !isTalking),
        take(1),
        filter(() => !!this.sound),
        untilDestroyed(this)
      ).subscribe(() => setTimeout(() => this.playSound(), DELAY_CONSTANTS.soundExercise));
    });;
  }

  public playSound() {
    this.audioService.play(this.sound);
  }
}
