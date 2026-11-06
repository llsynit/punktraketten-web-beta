import { Injectable } from '@angular/core';
import { PlanetColor } from './models/planet-color';

@Injectable()
export class PlanetService {

  private _colors: PlanetColor[] = [
    'pink',
    'green',
    'purple',
    'yellow',
  ];

  public get colors(): PlanetColor[] {
    return this._colors;
  }
}
