import { Component, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DELAY_CONSTANTS } from 'src/app/core/constants/delay.constant';
import { NavigationItemModel } from 'src/app/home/models/navigation-item.model';
import { RocketService } from '../../core/rocket.service';
import { PlanetService } from '../planet/planet.service';

@Component({
    selector: 'app-navigation-list',
    templateUrl: './navigation-list.component.html',
    standalone: false
})
export class NavigationListComponent {

  @Input()
  public items: NavigationItemModel[] | null;

  @Input()
  public navigationSound: boolean = false;

  @Input()
  public showPlanets: boolean = false;

  @Input()
  public namePrefix: string = "";

  @Input()
  public loading: boolean | null = false;

  @Input()
  public error: boolean | null = false;

  constructor(private router: Router,
    private route: ActivatedRoute,
    private rocketService: RocketService,
    private planetService: PlanetService,
  ) {
  }

  public navigate(event: Event, slug: string) {
    event.stopPropagation();
    event.preventDefault();

    if (this.navigationSound) {
      const callback = () => this.router.navigate([slug], { relativeTo: this.route });
      this.rocketService.launchRocket(DELAY_CONSTANTS.rocketLaunch, callback);
    } else {
      this.router.navigate([slug], { relativeTo: this.route });
    }
  }

  public get currentRoute() {
    return this.router.url + "/";
  }

  public getPlanetColor(index: number) {
    const colors = this.planetService.colors;
    return colors[index % colors.length];
  }

  public reloadPage() {
    window.location.reload();
  }
}
