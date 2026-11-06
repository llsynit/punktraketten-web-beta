import { BlockModel } from "./block.model";
import { NavigationItemModel } from "./navigation-item.model";

export interface AreaModel extends NavigationItemModel {
  blocks: BlockModel[];
}
