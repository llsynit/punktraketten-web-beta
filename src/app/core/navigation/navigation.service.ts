import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { BehaviorSubject, Observable } from 'rxjs';
import { StudentContentQueries } from 'src/app/home/state/student-content.queries';

@Injectable()
export class NavigationService {
  private _pageNotFound$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  private _show$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  constructor(
    private state$: Store,
    private router: Router
  ) {
  }

  public get pageNotFound$(): Observable<boolean> {
    return this._pageNotFound$.asObservable();
  }

  public setPageNotFound(show: boolean) {
    this._pageNotFound$.next(show);
  }

  public get show$(): Observable<boolean> {
    return this._show$.asObservable();
  }

  public setShowNavigation(show: boolean) {
    this._show$.next(show);
  }

  public changeArea() {
    const activePath = this.state$.selectSnapshot(StudentContentQueries.activePath());
    const subjectSlug = activePath[0];

    if (subjectSlug) {
      this.router.navigate([`/ovningar/${subjectSlug}`]);
    } else {
      this.router.navigate(['/']);
    }
  }
}