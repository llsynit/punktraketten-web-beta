import { Injectable } from '@angular/core';
import { Store } from '@ngxs/store';
import { LoadLearnContentAction } from './learn-content.action';

@Injectable()
export class LearnContentFacade {
  constructor(private state$: Store) {}

  public loadContent(): void {
    this.state$.dispatch(new LoadLearnContentAction());
  }
}