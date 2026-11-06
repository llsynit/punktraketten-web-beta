import { Component, OnDestroy, inject } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngxs/store';
import { Observable, distinctUntilChanged, filter, tap } from 'rxjs';
import { DELAY_CONSTANTS } from 'src/app/core/constants/delay.constant';
import { RobotService } from 'src/app/core/robot/robot.service';
import { LearnSectionType } from '../models/learn-section-type';
import { LearnSectionModel } from '../models/learn-section.model';
import { LearnContentQueries } from '../state/learn-content.queries';

@UntilDestroy()
@Component({
  templateUrl: './learn-section.component.html',
  standalone: false
})
export class LearnSectionComponent implements OnDestroy {
  public section$: Observable<LearnSectionModel | null> = inject(Store).select(
    LearnContentQueries.selectedSection()
  );

  public sectionType!: LearnSectionType;
  private audioTimeout?: ReturnType<typeof setTimeout>;

  constructor(private robotService: RobotService) {
    this.section$
      .pipe(
        filter((section): section is LearnSectionModel => !!section),
        distinctUntilChanged((a, b) => a.slug === b.slug),
        tap(section => {
          this.sectionType = section.type;

          if (this.audioTimeout) {
            clearTimeout(this.audioTimeout);
          }

          if (section.audio) {
            this.audioTimeout = setTimeout(() => {
              this.robotService.startTalking(section.audio);
            }, DELAY_CONSTANTS.pageIntroAudio);
          }
        }),
        untilDestroyed(this)
      )
      .subscribe();
  }

  ngOnDestroy(): void {
    if (this.audioTimeout) {
      clearTimeout(this.audioTimeout);
    }
  }
}