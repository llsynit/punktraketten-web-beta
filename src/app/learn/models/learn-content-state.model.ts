import { LearnSectionModel } from './learn-section.model';

export interface LearnContentStateModel {
  sections: LearnSectionModel[];
  synced: boolean;
}
