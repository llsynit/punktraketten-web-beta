import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { filter, map, Observable } from 'rxjs';

import {
  STUDENT_CONTENT_STATE_TOKEN,
  StudentContentStateModel
} from './home/state/student-content.state';

@Injectable({
  providedIn: 'root'
})
export class SubjectGuard implements CanActivate {
  constructor(
    private store: Store,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> {
    const subjectSlug = route.paramMap.get('subject');

    return this.store.select(STUDENT_CONTENT_STATE_TOKEN).pipe(
      filter((state: StudentContentStateModel) => state.synced),
      map((state: StudentContentStateModel) => {
        const subjects = state.tree ?? [];

        const subjectExists = subjects.some(
          subject => subject.slug === subjectSlug
        );

        if (subjectExists) {
          return true;
        }

        this.router.navigate(['/']);
        return false;
      })
    );
  }
}
