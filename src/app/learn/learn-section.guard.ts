import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { Observable, filter, map } from 'rxjs';
import { LearnSectionModel } from './models/learn-section.model';
import { LEARN_CONTENT_STATE_TOKEN } from './state/learn-content.state';

@Injectable()
export class LearnSectionGuard {
  constructor(private state$: Store, private router: Router) { }

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> {
    const selectedSection = route.paramMap.get('section');

    return this.state$.select(LEARN_CONTENT_STATE_TOKEN).pipe(
      filter(state => !!state.synced),
      map(state => {
        if (state.sections.some((section: LearnSectionModel) => section.slug === selectedSection)) {
          return true;
        } else {
          this.router.navigate(['/teststationen']);
          return false;
        }
      })
    );
  }
}
