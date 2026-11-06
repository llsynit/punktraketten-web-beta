import { Component, HostBinding, Input } from '@angular/core';
import { RocketConfig } from './models/rocket-config';

@Component({
    selector: 'app-rocket',
    templateUrl: './rocket.component.html',
    styleUrls: ['./rocket.component.scss'],
    standalone: false
})
export class RocketComponent {

  @HostBinding('class.angled') isAngled: boolean = false;

  private _config: RocketConfig;

  @Input()
  set config(value: RocketConfig) {
    this._config = value;
    this.isAngled = typeof value.rotation !== 'undefined' ? value.rotation % 90 !== 0 : false;
  }

  get config(): RocketConfig {
    return this._config;
  }

  public get rotationValue() {
    return `${this.config.rotation || 0}deg`;
  }
}
