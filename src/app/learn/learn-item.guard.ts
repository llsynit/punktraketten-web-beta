import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { Observable, filter, map } from 'rxjs';
import { LearnItemModel } from './models/learn-item.model';
import { LearnSectionModel } from './models/learn-section.model';
import { LEARN_CONTENT_STATE_TOKEN } from './state/learn-content.state';

@Injectable()
export class LearnItemGuard {
  constructor(private state$: Store, private router: Router) { }

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> {
    const selectedItem = route.paramMap.get('item');
    const selectedSection = route.paramMap.get('section');

    return this.state$.select(LEARN_CONTENT_STATE_TOKEN).pipe(
      filter(state => !!state.synced),
      map(state => {
        const section = state.sections.find((section: LearnSectionModel) => section.slug === selectedSection);
        if (section && section.items.some((item: LearnItemModel) => item.slug === selectedItem)) {
          return true;
        } else {
          this.router.navigate([`/teststationen/${selectedSection}`]);
          return false;
        }
      })
    );
  }
}
