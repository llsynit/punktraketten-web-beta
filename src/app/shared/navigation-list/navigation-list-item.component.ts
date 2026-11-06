import { Component, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DELAY_CONSTANTS } from 'src/app/core/constants/delay.constant';
import { RocketService } from '../../core/rocket.service';
import { PlanetService } from '../planet/planet.service';

@Component({
    selector: 'app-navigation-list-item',
    templateUrl: './navigation-list-item.component.html',
    styleUrls: ['./navigation-list-item.component.scss'],
    standalone: false
})
export class NavigationListItemComponent {

  @Input()
  public navigationSound: boolean;

  @Input()
  public name: string;

  @Input()
  public slug: string = "";

  @Input()
  public index: number = 1;

  @Input()
  public muted: boolean = false;

  constructor(private router: Router,
    private route: ActivatedRoute,
    private rocketService: RocketService,
    private planetService: PlanetService
  ) { }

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

  public get planetColor() {
    const colors = this.planetService.colors;
    return colors[this.index % colors.length];
  }
}
