import { Injectable } from '@angular/core';
import { Action, NgxsOnInit, State, StateContext, StateToken } from '@ngxs/store';
import { catchError, tap, throwError } from 'rxjs';
import { ContentRepository } from '../content.repository';
import { ContentNode } from '../models/content-node.model';
import {
  LoadStudentContentAction,
  LoadStudentContentFailedAction
} from './student-content.action';

export interface StudentContentStateModel {
  tree: ContentNode[];
  synced: boolean;
  error: boolean;
}

export const STUDENT_CONTENT_STATE_TOKEN =
  new StateToken<StudentContentStateModel>('studentContent');

@State<StudentContentStateModel>({
  name: STUDENT_CONTENT_STATE_TOKEN,
  defaults: {
    tree: [],
    synced: false,
    error: false,
  }
})
@Injectable()
export class StudentContentState implements NgxsOnInit {
  constructor(private contentRepository: ContentRepository) {}

  ngxsOnInit(ctx: StateContext<StudentContentStateModel>): void {
    ctx.dispatch(new LoadStudentContentAction());
  }

  @Action(LoadStudentContentAction)
  loadStudentContent(ctx: StateContext<StudentContentStateModel>) {
    return this.contentRepository.getContentTree().pipe(
      tap((tree: ContentNode[]) => {
        ctx.patchState({
          tree,
          synced: true,
          error: false,
        });
      }),
      catchError(error => {
        ctx.patchState({
          tree: [],
          synced: false,
          error: true,
        });
        return throwError(() => error);
      })
    );
  }

  @Action(LoadStudentContentFailedAction)
  loadStudentContentFailed(ctx: StateContext<StudentContentStateModel>): void {
    ctx.patchState({
      tree: [],
      synced: false,
      error: true,
    });
  }
}