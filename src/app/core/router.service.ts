import { Injectable } from "@angular/core";
import { NavigationEnd, Router } from "@angular/router";
import { filter, map } from "rxjs";

@Injectable()
export class RouterService {

  private _previousUrl: string;
  private _currentUrl: string;

  constructor(private router: Router) {
    this._currentUrl = this.router.url;
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event: NavigationEnd) => event.urlAfterRedirects),
    ).subscribe(url => {
      this._previousUrl = this._currentUrl;
      this._currentUrl = url;
    });
  }

  public get previousUrl() {
    return this._previousUrl;
  }
}
