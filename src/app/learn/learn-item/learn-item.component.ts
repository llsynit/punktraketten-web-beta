import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngxs/store';
import { Observable, distinctUntilChanged, filter, take } from 'rxjs';
import { AudioService } from 'src/app/core/audio.service';
import { RobotService } from 'src/app/core/robot/robot.service';
import { LearnItemModel } from '../models/learn-item.model';
import { LearnContentFacade } from '../state/learn-content.facade';
import { LearnContentQueries } from '../state/learn-content.queries';

@UntilDestroy()
@Component({
    templateUrl: './learn-item.component.html',
    standalone: false
})
export class LearnItemComponent implements OnInit {

  @ViewChild('nextButton') nextButton: ElementRef;

  public nextItemSlug: string | null;
  public backgroundImage$: Observable<string>;
  public item: LearnItemModel;
  private readonly exercisesOutro = "assets/audio/exxi/bra-jobbat-teststationen.wav";

  constructor(
    private robotService: RobotService,
    private audioService: AudioService,
    private router: Router,
    private route: ActivatedRoute,
    private state$: Store,
    private learnFacade: LearnContentFacade
  ) {
    this.state$.select(LearnContentQueries.nextItemSlug$()).pipe(
      untilDestroyed(this),
    ).subscribe(slug => this.nextItemSlug = slug);
  }

  ngOnInit(): void {
    this.state$.select(LearnContentQueries.selectedItem()).pipe(
      filter(item => !!item),
      distinctUntilChanged(),
      untilDestroyed(this)
    ).subscribe(item => {
      if (item) {
        if (item?.content) {
          setTimeout(() => {
            this.item = { ...item };
            this.toggleAudio();
          }, 0);
        }
      }
    });
  }

  public onAnswered(isCorrect: boolean) {
    if (isCorrect) {
      this.robotService.correct();
    } else {
      this.robotService.incorrect();
    }

    this.audioService.stoppedPlaying$.pipe(
      take(1),
      untilDestroyed(this),
    ).subscribe(() => {
      if (isCorrect) {
        this.next();
      } else {
        this.toggleAudio();
      }
    });
  }

  public toggleAudio() {
    this.audioService.currentlyPlaying$.pipe(take(1), untilDestroyed(this)).subscribe(src => {
      if (src !== `/assets/data/${this.item.content.audio}` || src === null) {
        this.robotService.startTalking(`/assets/data/${this.item.content.audio}`);
      } else {
        this.robotService.stopTalking();
        this.audioService.pause();
      }
    })
  }

  public next() {
    if (this.nextItemSlug) {
      this.router.navigate([`../${this.nextItemSlug}`], { relativeTo: this.route });
    } else {
      this.robotService.startTalking(this.exercisesOutro);
      this.audioService.stoppedPlaying$.pipe(
        take(1),
        untilDestroyed(this)
      ).subscribe(() => this.router.navigate([`/teststationen`], { relativeTo: this.route }));
    }
  }
}
