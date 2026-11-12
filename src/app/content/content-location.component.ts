import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngxs/store';
import { Observable, combineLatest, distinctUntilChanged, filter, map } from 'rxjs';
import { BackgroundSoundService } from '../core/background-sound.service';
import { ExerciseService } from '../exercises/exercise.service';
import { ExerciseTypeSound } from '../exercises/models/exercise-type-sound';
import { Exercise } from '../exercises/models/exercise.model';
import { NavigationItemModel } from '../home/models/navigation-item.model';
import { StudentContentQueries } from '../home/state/student-content.queries';


@UntilDestroy()
@Component({
  selector: 'app-content-location',
  templateUrl: './content-location.component.html',
  standalone: false
})
export class ContentLocationComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly bgSoundService = inject(BackgroundSoundService);
  private readonly exerciseService = inject(ExerciseService);
  private readonly router = inject(Router);

  public firstExerciseChildUrl$: Observable<string | null> =
    this.store.select(StudentContentQueries.firstExerciseChildUrl());

  public currentItems$: Observable<NavigationItemModel[]> =
    this.store.select(StudentContentQueries.currentItems());

  public currentExercise$: Observable<Exercise | null> =
    this.store.select(StudentContentQueries.currentExercise());

  public currentTitle$: Observable<string> =
    this.store.select(StudentContentQueries.currentNodeName());

  public synced$: Observable<boolean> =
    this.store.select(StudentContentQueries.synced());

  public error$: Observable<boolean> =
    this.store.select(StudentContentQueries.error());

  public isFeedback$: Observable<boolean> =
    this.store.select(StudentContentQueries.isFeedbackRoute());

  public showExercise$: Observable<boolean> =
    combineLatest([this.currentExercise$, this.isFeedback$]).pipe(
      map(([exercise, isFeedback]) => !!exercise && !isFeedback)
    );

  public showNavigation$: Observable<boolean> =
    combineLatest([this.currentExercise$, this.isFeedback$]).pipe(
      map(([exercise, isFeedback]) => !exercise && !isFeedback)
    );

  public exercise: Exercise | null = null;

  private readonly spaceSound = 'assets/audio/backgrounds/space-bg.aac';

  ngOnInit(): void {
    this.bgSoundService.play(this.spaceSound);

    this.firstExerciseChildUrl$
      .pipe(
        filter((url): url is string => !!url),
        distinctUntilChanged(),
        untilDestroyed(this)
      )
      .subscribe(url => {
        const currentUrl = this.router.url.split('?')[0].split('#')[0];

        if (currentUrl !== url) {
          this.router.navigateByUrl(url, { replaceUrl: true });
        }
      });

    this.currentExercise$
      .pipe(
        distinctUntilChanged((previous, current) => previous?.key === current?.key),
        filter((exercise): exercise is Exercise => !!exercise),
        untilDestroyed(this)
      )
      .subscribe(exercise => {
        setTimeout(() => {
          this.exercise = { ...exercise };
        }, 0);
      });
  }

  public get isGalaxySelection(): boolean {
    return this.router.isActive('/ovningar/rombasen', {
      paths: 'exact',
      queryParams: 'ignored',
      fragment: 'ignored',
      matrixParams: 'ignored',
    });
  }

  public onAnswered(isCorrect: boolean): void {
    this.exerciseService.giveFeedback(isCorrect);
  }

  public nextExercise(): void {
    setTimeout(() => this.exerciseService.nextExercise(), 0);
  }

  public get soundExercise(): ExerciseTypeSound | null {
    return this.exercise as ExerciseTypeSound | null;
  }
}
