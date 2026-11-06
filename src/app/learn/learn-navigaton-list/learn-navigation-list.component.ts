import { Component, Input } from '@angular/core';
import { AudioService } from 'src/app/core/audio.service';
import { LearnItemModel } from '../models/learn-item.model';
import { LearnSectionModel } from '../models/learn-section.model';

@Component({
    selector: 'app-learn-navigation-list',
    templateUrl: './learn-navigation-list.component.html',
    standalone: false
})
export class LearnNavigationListComponent {

  @Input()
  public items: (LearnSectionModel | LearnItemModel)[] | null;

  constructor(private audioService: AudioService) {
  }

  public isInstantAudio(item: LearnSectionModel | LearnItemModel) {
    return item.type === 'instantAudio';
  }

  public asLearnItem(item: LearnSectionModel | LearnItemModel) {
    return item as LearnItemModel;
  }

  public get currentlyPlaying$() {
    return this.audioService.currentlyPlaying$;
  }
}
