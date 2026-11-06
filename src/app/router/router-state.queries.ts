import { Injectable } from '@angular/core';
import { RouterState, RouterStateModel as RouterStateOuterModel } from '@ngxs/router-plugin';
import { createSelector } from '@ngxs/store';
import { RouterStateModel } from './router-state.model';

@Injectable()
export class RouterStateQueries {

  static testLabIsActive() {
    return createSelector([RouterState], ({ state }: RouterStateOuterModel<RouterStateModel>) => {
      return state ? state.testLabActive : false;
    });
  }

  static onTestLabBaseRoute() {
    return createSelector([RouterState], ({ state }: RouterStateOuterModel<RouterStateModel>) => {
      return state?.url === "/teststationen";
    });
  }

  static area() {
    return createSelector([RouterState], ({ state }: RouterStateOuterModel<RouterStateModel>) => {
      return state?.area;
    });
  }

  static block() {
    return createSelector([RouterState], ({ state }: RouterStateOuterModel<RouterStateModel>) => {
      return state?.block;
    });
  }

  static exercise() {
    return createSelector([RouterState], ({ state }: RouterStateOuterModel<RouterStateModel>) => {
      return state?.exercise;
    });
  }

  static subject() {
    return createSelector([RouterState], ({ state }: RouterStateOuterModel<RouterStateModel>) => {
      return state?.subject;
    });
  }

  static section() {
    return createSelector([RouterState], ({ state }: RouterStateOuterModel<RouterStateModel>) => {
      return state?.section;
    });
  }

  static item() {
    return createSelector([RouterState], ({ state }: RouterStateOuterModel<RouterStateModel>) => {
      return state?.item;
    });
  }
}
