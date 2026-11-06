import { NavigationItemModel } from "src/app/home/models/navigation-item.model";
import { LearnItemContentModel } from "./learn-item-content.model";

export interface LearnItemModel extends NavigationItemModel {
  content: LearnItemContentModel;
  type: string;
}
