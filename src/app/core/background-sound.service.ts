import { appAssetPath } from './app-asset-path';
import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';

@Injectable()
export class BackgroundSoundService {

  private renderer: Renderer2;
  private audio: HTMLAudioElement = new Audio();
  private keyListener: () => void;
  private clickListener: () => void;

  constructor(private rendererFactory: RendererFactory2) {
    this.audio.loop = false;
    this.renderer = this.rendererFactory.createRenderer(null, null);
  }

  public play(source: string) {
    this.audio.src = appAssetPath(source);
    this.audio.currentTime = 0;
    this.audio.play().catch(error => {
      if (error.name === "NotAllowedError") {
        this.keyListener = this.renderer.listen("document", "keydown", () => this.triggeredBackgroundSound(source));
        this.clickListener = this.renderer.listen("document", "click", () => this.triggeredBackgroundSound(source));
      }
    });
  }

  private triggeredBackgroundSound(source: string) {
    this.play(source);
    this.keyListener();
    this.clickListener();
  }

  public pause(): void {
    this.audio.pause();

    if (typeof this.keyListener !== 'undefined') {
      this.keyListener();
    }

    if (typeof this.clickListener !== 'undefined') {
      this.clickListener();
    }
  }
}
