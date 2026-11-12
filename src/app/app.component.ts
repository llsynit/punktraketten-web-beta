import { Component, HostListener, OnInit, Renderer2 } from '@angular/core';
import { ActivatedRoute, NavigationEnd, NavigationStart, Router } from '@angular/router';
import { UntilDestroy } from '@ngneat/until-destroy';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { FocusService } from './core/focus-holder/focus.service';
import { NavigationService } from './core/navigation/navigation.service';
import { RobotService } from './core/robot/robot.service';
import { RocketService } from './core/rocket.service';
import { TitleService } from './shared/title.service';

@UntilDestroy()
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: false
})
export class AppComponent implements OnInit {
  title = 'Punktraketten';

  constructor(
    private renderer: Renderer2,
    private router: Router,
    private titleService: TitleService,
    private activatedRoute: ActivatedRoute,
    private rocketService: RocketService,
    private robotService: RobotService,
    private navigationService: NavigationService,
    private focusService: FocusService
  ) {}

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationStart)
      )
      .subscribe(() => this.focusService.activateFocusHolder());

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        map(() => this.activatedRoute.snapshot)
      )
      .subscribe(route => {
        this.titleService.setTitle(this.title);

        while (route.firstChild) {
          route = route.firstChild;
        }

        if (route.paramMap.get('exercise') === null && route.paramMap.get('item') === null) {
          this.focusService.focusOnPageHeading();
        }

        this.robotService.updateHideShadow(!!route.data['robotConfig']?.hideShadow);
      });
  }

  public get rocketConfig$(): Observable<any> {
    return this.rocketService.rocketConfig$;
  }

  public get hideRobotShadow$(): Observable<boolean> {
    return this.robotService.hideShadow$;
  }

  public get showNavigation$(): Observable<boolean> {
    return this.navigationService.show$;
  }

  @HostListener('document:keydown.tab', ['$event'])
  onKeyDownTab(): void {
    this.toggleFocusIndication();
  }

  @HostListener('document:keydown.shift.tab', ['$event'])
  onKeyDownShiftTab(): void {
    this.toggleFocusIndication();
  }

  private toggleFocusIndication(): void {
    if (!document.body.classList.contains('is-accessible')) {
      this.renderer.addClass(document.body, 'is-accessible');
      const listener = this.renderer.listen('document', 'click', () => {
        this.renderer.removeClass(document.body, 'is-accessible');
        listener();
      });
    }
  }
}