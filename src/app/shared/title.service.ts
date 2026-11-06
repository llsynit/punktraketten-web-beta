import { Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngxs/store';
import { take } from 'rxjs';
import { StudentContentQueries } from '../home/state/student-content.queries';
import { LearnContentQueries } from '../learn/state/learn-content.queries';
import { TranslationService } from './i18n/translation.service';

@Injectable()
export class TitleService {
  private readonly titleAppendix = ' — Punktraketten';

  constructor(
    private title: Title,
    private state$: Store,
    private activatedRoute: ActivatedRoute,
    private translations: TranslationService
  ) {}

  public setTitle(defaultTitle: string): void {
    const activeNode = this.state$.selectSnapshot(StudentContentQueries.activeNode());
    if (activeNode) {
      this.title.setTitle(activeNode.name + this.titleAppendix);
      return;
    }

    const section = this.state$.selectSnapshot(LearnContentQueries.selectedSection());
    if (section) {
      const item = this.state$.selectSnapshot(LearnContentQueries.selectedItem());
      this.title.setTitle((item ? item.name : section.name) + this.titleAppendix);
      return;
    }

    const currentRoute = this.getChild(this.activatedRoute);
    currentRoute.data.pipe(take(1)).subscribe(data => {
      if (data['titleKey']) {
        this.translations.translate$(data['titleKey']).pipe(take(1)).subscribe(translated => {
          // Ignore a translation arriving after the user has navigated elsewhere.
          if (this.getChild(this.activatedRoute) === currentRoute) {
            this.title.setTitle(translated + this.titleAppendix);
          }
        });
      } else {
        this.title.setTitle(data['title'] ? data['title'] + this.titleAppendix : defaultTitle);
      }
    });
  }

  private getChild(route: ActivatedRoute): ActivatedRoute {
    return route.firstChild ? this.getChild(route.firstChild) : route;
  }
}
