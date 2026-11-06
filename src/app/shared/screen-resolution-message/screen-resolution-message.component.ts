import { Component } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { BehaviorSubject, fromEvent } from 'rxjs';

@UntilDestroy()
@Component({
    selector: 'app-screen-resolution-message',
    templateUrl: './screen-resolution-message.component.html',
    styleUrls: ['./screen-resolution-message.component.scss'],
    standalone: false
})
export class ScreenResolutionMessageComponent {
  public screenWidth: number = window.screen.width;
  public screenHeight: number = window.screen.height;
  public viewportWidth$ = new BehaviorSubject<number>(window.innerWidth);
  public viewportHeight$ = new BehaviorSubject<number>(window.innerHeight);

  constructor() {
    fromEvent(window, 'resize').pipe(
      untilDestroyed(this),
    ).subscribe(() => {
      this.viewportWidth$.next(window.innerWidth);
      this.viewportHeight$.next(window.innerHeight);
    });
  }
}