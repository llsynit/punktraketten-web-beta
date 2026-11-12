import { Component, ElementRef, HostListener, Input, OnInit, ViewChild } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { RobotService } from './robot.service';

import * as rive from '@rive-app/canvas';
@UntilDestroy()
@Component({
    selector: 'app-robot',
    templateUrl: './robot.component.html',
    styleUrls: ['./robot.component.scss'],
    standalone: false
})
export class RobotComponent implements OnInit {

  @ViewChild('robotCanvas', { static: true }) robotCanvas: ElementRef<HTMLCanvasElement>;

  @Input()
  public showShadow: boolean | null;

  public successTrigger: any;
  public failTrigger: any;
  public achievementTrigger: any;
  public talkTrigger: any;
  private isTalking = false;
  public screenWidth: number;
  public riveInstance: any;

  @HostListener('window:resize', ['$event.target'])
  onResized(target: any) {
    this.screenWidth = target.innerWidth;
    this.riveInstance.layout = new rive.Layout({
      maxX: this.canvasDimension,
      maxY: this.canvasDimension,
    })
  }

  constructor(private robotService: RobotService) {
    this.robotService.correctAnswer$.pipe(untilDestroyed(this)).subscribe(() => this.showCorrectFace());
    this.robotService.incorrectAnswer$.pipe(untilDestroyed(this)).subscribe(() => this.showIncorrectFace());
    this.robotService.achievement$.pipe(untilDestroyed(this)).subscribe(() => this.showAchievementFace());
    this.robotService.isTalking$.pipe(untilDestroyed(this)).subscribe(isTalking => {
      this.isTalking = isTalking;
      this.updateTalkTrigger();
    });
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.initRiveAnimation()
  }

  private initRiveAnimation() {
    rive.RuntimeLoader.setWasmUrl(
      new URL('assets/rive/rive.wasm', document.baseURI).href
    );
    this.riveInstance = new rive.Rive({
      src: './assets/rive/punktrobot.riv',
      stateMachines: 'Punkt-robot',
      canvas: this.robotCanvas.nativeElement,
      layout: new rive.Layout({
        maxX: this.canvasDimension,
        maxY: this.canvasDimension,
      }),
      autoplay: true,
      onLoad: () => this.initRiveTriggers(),
    });
  }

  private initRiveTriggers() {
    const inputs = this.riveInstance.stateMachineInputs('Punkt-robot');

    this.successTrigger = inputs.find((i: { name: string; }) => i.name === 'rightAnswer');
    this.failTrigger = inputs.find((i: { name: string; }) => i.name === 'wrongAnswer');
    this.achievementTrigger = inputs.find((i: { name: string; }) => i.name === 'achievement');
    this.talkTrigger = inputs.find((i: { name: string; }) => i.name === 'isTalking');
    this.updateTalkTrigger();
  }

  private updateTalkTrigger(): void {
    if (this.talkTrigger) {
      this.talkTrigger.value = this.isTalking;
    }
  }

  public get canvasDimension() {
    return this.screenWidth * 0.2;
  }

  public showCorrectFace() {
    this.talkTrigger.value = false;
    this.successTrigger.fire();
  }

  public showIncorrectFace() {
    this.talkTrigger.value = false;
    this.failTrigger.fire();
  }

  public showAchievementFace() {
    this.talkTrigger.value = false;
    this.achievementTrigger.fire();
  }
}
