import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, Router } from "@angular/router";
import { Store } from "@ngxs/store";
import { Observable, distinctUntilChanged, filter, map } from "rxjs";
import { ExerciseService } from "../exercises/exercise.service";
import { StudentContentQueries } from "../home/state/student-content.queries";

@Injectable()
export class BlockGuard {
  constructor(private state$: Store, private router: Router, private exerciseService: ExerciseService) { }

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> {
    return this.state$.select(StudentContentQueries.exercises()).pipe(
      map(exercises => {
        if (!!exercises) {
          return exercises;
        } else {
          this.exerciseService.quitExercise();
          return [];
        }
      }),
      filter(exercises => exercises.length > 0),
      map(exercises => exercises[0].key),
      distinctUntilChanged(),
      map(slug => {
        const selectedSubject = route.paramMap.get('subject');
        const selectedArea = route.paramMap.get('area');
        const selectedBlock = route.paramMap.get('block');
        this.router.navigate([`ovningar/${selectedSubject}/${selectedArea}/${selectedBlock}/${slug}`]);
        return true;
      })
    );
  }
}
