import { Component, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngxs/store';
import { Observable, combineLatest, filter, map, mergeMap, of } from 'rxjs';
import { TranslationService } from 'src/app/shared/i18n/translation.service';
import { ExerciseService } from 'src/app/exercises/exercise.service';
import { StudentContentQueries } from 'src/app/home/state/student-content.queries';
import { BackButtonTextModel } from '../models/back-button-text.model';
import { NavigationService } from './navigation.service';

export interface BackNavigationTarget {
  text?: string;
  title?: string;
}

/** Preserve the navigation target while constructing accessible Norwegian labels. */
export function backButtonLabels(
  target: BackNavigationTarget | null | undefined,
  back: string,
  backTo: string
): BackButtonTextModel {
  const destination = target?.text || target?.title;
  return destination && destination !== back
    ? { readingLabel: backTo.replace('{destination}', destination), visibleLabel: destination }
    : { readingLabel: back, visibleLabel: back };
}

@UntilDestroy()
@Component({
    selector: 'app-back-button',
    templateUrl: './back-button.component.html',
    styleUrls: ['./back-button.component.scss'],
    standalone: false
})
export class BackButtonComponent {

  public backText$: Observable<BackButtonTextModel> = combineLatest([
    inject(Store).select(StudentContentQueries.backText()),
    inject(TranslationService).translate$('navigation.back'),
    inject(TranslationService).translate$('navigation.backTo'),
  ]).pipe(map(([target, back, backTo]) => backButtonLabels(target, back, backTo)));

  public show$: Observable<boolean>;
  public isExercise: boolean;

  constructor(
    private router: Router,
    private exerciseService: ExerciseService,
    private store$: Store,
    private navigationService: NavigationService,
  ) {

    this.show$ = this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event: NavigationEnd) => event.urlAfterRedirects),
      mergeMap((url: string) => combineLatest([of(url), this.navigationService.pageNotFound$])),
      map(([url, pageNotFound]) => pageNotFound ? false : !url.includes('slut') && url !== '/' && !url.startsWith('/start'))
    );

    this.store$.select(StudentContentQueries.activeNavLevel()).pipe(
      untilDestroyed(this)
    ).subscribe(level => this.isExercise = (level === 'block'));
  }

  public navigateBack() {
    if (this.isExercise) {
      this.quitExercise();
    } else {
      this.back();
    }
  }

  public quitExercise(): void {
    this.exerciseService.quitExercise();
  }

  public back() {
    const url = this.router.routerState.snapshot.url;
    const newUrl = url.slice(0, url.lastIndexOf('/'));
    if (url.startsWith('/ovningar/') && newUrl !== '/ovningar') {
      const target = this.store$.selectSnapshot(StudentContentQueries.parentPathUrl());
      this.router.navigateByUrl(target);
      return;
    }

    this.router.navigate([newUrl]);
  }

}
