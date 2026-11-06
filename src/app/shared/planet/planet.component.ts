import { Component, Input } from '@angular/core';
import { PlanetColor } from './models/planet-color';
import { PlanetPattern } from './models/planet-pattern';
import { PlanetShade } from './models/planet-shade';

@Component({
    selector: 'app-planet',
    templateUrl: './planet.component.html',
    styleUrls: ['./planet.component.scss'],
    standalone: false
})
export class PlanetComponent {

  @Input()
  public color: PlanetColor = 'pink';

  @Input()
  public shade: PlanetShade = 1;

  @Input()
  public pattern: PlanetPattern = 0;

  @Input()
  public patternColor: PlanetColor = 'purple';

  @Input()
  public hasArch: boolean = false;

  @Input()
  public archColor: PlanetColor = 'yellow';
}
