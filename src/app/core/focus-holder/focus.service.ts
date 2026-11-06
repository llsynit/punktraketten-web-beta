import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable()
export class FocusService {

  private _activateFocusHolder$ = new Subject<void>();

  public get activateFocusHolder$() {
    return this._activateFocusHolder$.asObservable();
  }

  public activateFocusHolder() {
    this._activateFocusHolder$.next();
  }

  public focusOnPageHeading() {
    setTimeout(() => {
      const heading = document.querySelector('h1');

      if (heading) {
        heading.focus();
      }
    }, 0);
  }
}