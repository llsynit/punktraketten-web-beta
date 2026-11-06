import { AreaModel } from "./area.model";
import { NavigationItemModel } from "./navigation-item.model";

export interface LevelModel extends NavigationItemModel {
  areas: AreaModel[];
}
