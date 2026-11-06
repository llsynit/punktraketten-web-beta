import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { RocketService } from '../../core/rocket.service';

@Component({
    selector: 'app-flying-rocket',
    templateUrl: './flying-rocket.component.html',
    styleUrls: ['./flying-rocket.component.scss', './rocket.component.scss'],
    standalone: false
})
export class FlyingRocketComponent {

  public showRocket$: Observable<boolean>;

  constructor(private rocketService: RocketService) {
    this.showRocket$ = this.rocketService.showFlyingRocket$;
  }
}
