import { LevelModel } from "./level.model";
import { NavigationItemModel } from "./navigation-item.model";

export interface SubjectModel extends NavigationItemModel {
  levels: LevelModel[];
}
