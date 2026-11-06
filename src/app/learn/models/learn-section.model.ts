import { NavigationItemModel } from "src/app/home/models/navigation-item.model";
import { LearnItemModel } from "./learn-item.model";
import { LearnSectionType } from "./learn-section-type";

export interface LearnSectionModel extends NavigationItemModel {
  type: LearnSectionType;
  audio: string;
  items: LearnItemModel[];
}
