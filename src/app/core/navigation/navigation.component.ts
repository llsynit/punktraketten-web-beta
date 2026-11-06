import { Component, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { Observable, combineLatest, of } from 'rxjs';
import { filter, map, mergeMap } from 'rxjs/operators';
import { NavLevel } from 'src/app/home/models/nav-level.model';
import { StudentContentQueries } from 'src/app/home/state/student-content.queries';
import { RouterStateQueries } from 'src/app/router/router-state.queries';
import { NavigationService } from './navigation.service';

@Component({
    selector: 'app-navigation',
    templateUrl: './navigation.component.html',
    styleUrls: ['./navigation.component.scss'],
    standalone: false
})
export class NavigationComponent {

  public activeNavLevel$: Observable<NavLevel | null> = inject(Store).select(StudentContentQueries.activeNavLevel());
  public testLabIsActive$: Observable<boolean> = inject(Store).select(RouterStateQueries.testLabIsActive());

  constructor(
    private router: Router,
    private navigationService: NavigationService,
  ) {
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event: NavigationEnd) => event.urlAfterRedirects),
      mergeMap((url: string) => combineLatest([of(url), this.navigationService.pageNotFound$]))
    ).subscribe(([url, pageNotFound]) => {
      const show = pageNotFound ? false : !url.includes('logga-in') && url !== '/' && !url.includes('start');
      this.navigationService.setShowNavigation(show);
    });
  }

  public get show$() {
    return this.navigationService.show$;
  }
}
