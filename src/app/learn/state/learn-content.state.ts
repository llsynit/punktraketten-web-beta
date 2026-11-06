import { Injectable } from '@angular/core';
import { Action, NgxsOnInit, State, StateContext, StateToken } from '@ngxs/store';
import { catchError, tap, throwError } from 'rxjs';
import { LearnService } from '../learn.service';
import { LearnSectionModel } from '../models/learn-section.model';
import {
  LoadLearnContentAction,
  LoadLearnContentFailedAction
} from './learn-content.action';

export interface LearnContentStateModel {
  sections: LearnSectionModel[];
  synced: boolean;
  error: boolean;
}

export const LEARN_CONTENT_STATE_TOKEN =
  new StateToken<LearnContentStateModel>('learnContent');

@State<LearnContentStateModel>({
  name: LEARN_CONTENT_STATE_TOKEN,
  defaults: {
    sections: [],
    synced: false,
    error: false,
  }
})
@Injectable()
export class LearnContentState implements NgxsOnInit {
  constructor(private learnService: LearnService) {}

  ngxsOnInit(ctx: StateContext<LearnContentStateModel>): void {
    ctx.dispatch(new LoadLearnContentAction());
  }

  @Action(LoadLearnContentAction)
  loadLearnContent(ctx: StateContext<LearnContentStateModel>) {
    return this.learnService.getSections().pipe(
      tap((sections: LearnSectionModel[]) => {
        ctx.patchState({
          sections,
          synced: true,
          error: false,
        });
      }),
      catchError(error => {
        ctx.patchState({
          synced: false,
          error: true,
        });
        return throwError(() => error);
      })
    );
  }

  @Action(LoadLearnContentFailedAction)
  loadLearnContentFailed(ctx: StateContext<LearnContentStateModel>) {
    ctx.patchState({
      synced: false,
      error: true,
    });
  }
}