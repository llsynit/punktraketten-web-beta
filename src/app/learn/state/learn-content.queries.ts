import { Injectable } from '@angular/core';
import { createSelector } from '@ngxs/store';
import { RouterStateQueries } from 'src/app/router/router-state.queries';
import { LearnContentStateModel } from '../models/learn-content-state.model';
import { LearnItemModel } from '../models/learn-item.model';
import { LearnSectionModel } from '../models/learn-section.model';
import { LearnContentState } from './learn-content.state';

@Injectable()
export class LearnContentQueries {

  static sections() {
    return createSelector([LearnContentState], (state: LearnContentStateModel) => {
      return state.sections;
    });
  }

  static selectedSection() {
    return createSelector([LearnContentQueries.sections(), RouterStateQueries.section()], (sections: LearnSectionModel[], activeSection: string) => {
      if (activeSection) {
        return sections.find(section => section.slug === activeSection) || null;
      }

      return null;
    })
  }

  static items() {
    return createSelector([LearnContentQueries.selectedSection()], (selectedSection: LearnSectionModel) => {
      return selectedSection?.items ?? [];
    })
  }

  static selectedItem() {
    return createSelector([LearnContentQueries.items(), RouterStateQueries.item()], (items: LearnItemModel[], activeItem: string) => {
      if (activeItem) {
        return items.find(item => item.slug === activeItem) || null;
      }

      return null;
    });
  }

  static nextItemSlug$() {
    return createSelector([LearnContentQueries.selectedItem(), LearnContentQueries.items()], (item: LearnItemModel, items: LearnItemModel[]) => {
      const currentIndex = items.findIndex(i => i.slug === item?.slug);
      return currentIndex > -1 && currentIndex !== items.length - 1 ? items[currentIndex + 1].slug : null;
    });
  }
}
