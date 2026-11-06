import { RouterStateSnapshot } from '@angular/router';
import { RouterStateSerializer } from '@ngxs/router-plugin';
import { RouterStateModel } from './router-state.model';

export class CustomRouterStateSerializer implements RouterStateSerializer<RouterStateModel> {
  serialize(routerState: RouterStateSnapshot): RouterStateModel {

    let { url, root: route } = routerState;
    while (route.firstChild) {
      route = route.firstChild;
    }

    const subject = route.params.subject;
    const area = route.params.area;
    const block = route.params.block;
    const exercise = route.params.exercise;
    const section = route.params.section;
    const item = route.params.item;
    const testLabActive = routerState.url.startsWith('/teststationen');

    return { url, subject, area, block, exercise, section, item, testLabActive };
  }
}
