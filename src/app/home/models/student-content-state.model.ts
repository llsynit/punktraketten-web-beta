import { SubjectModel } from './subject.model';

export interface StudentContentStateModel {
  subjects: SubjectModel[];
  synced: boolean;
  error: boolean;
}
