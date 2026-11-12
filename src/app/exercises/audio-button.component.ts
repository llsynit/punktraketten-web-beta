import { Component, OnInit } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { filter, switchMap, takeUntil, tap, timer } from 'rxjs';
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

  public get instructionPlaying(): boolean {
    return !!this.audio && this.audioService.currentlyPlaying$.value === this.audio;
  }

  ngOnInit(): void {
    this.audioService.playbackEnded$.pipe(
      filter(source => source === this.audio && !!this.sound),
      switchMap(source => timer(DELAY_CONSTANTS.soundExercise).pipe(
        takeUntil(this.audioService.stoppedPlaying$),
        filter(() => source === this.audio && !!this.sound),
      )),
      untilDestroyed(this)
    ).subscribe(() => this.playSound());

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
    if (this.instructionPlaying) {
      this.audioService.pause();
      return;
    }

    void this.robotService.startTalking(this.audio);
  }

  public playSound() {
    this.audioService.play(this.sound);
  }
}
