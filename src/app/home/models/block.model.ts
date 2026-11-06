import { Exercise } from "src/app/exercises/models/exercise.model";
import { NavigationItemModel } from "./navigation-item.model";

export interface BlockModel extends NavigationItemModel {
  exercises: Exercise[],
}
