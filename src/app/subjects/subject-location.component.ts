import { AfterViewInit, Component, OnDestroy, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { BackgroundSoundService } from '../core/background-sound.service';
import { AreaModel } from '../home/models/area.model';
import { StudentContentQueries } from '../home/state/student-content.queries';

@Component({
    templateUrl: './subject-location.component.html',
    styleUrls: ['./subject-location.component.scss'],
    standalone: false
})
export class SubjectLocationComponent implements AfterViewInit, OnDestroy {

  public areas$: Observable<AreaModel[]> = inject(Store).select(StudentContentQueries.areas());
  public currentSubjectName$: Observable<string> = inject(Store).select(StudentContentQueries.currentSubjectName());

  private readonly spaceSound = "assets/audio/backgrounds/space-bg.aac";

  constructor(private bgSoundService: BackgroundSoundService) {
  }

  ngAfterViewInit() {
    this.bgSoundService.play(this.spaceSound);
  }

  ngOnDestroy() {
    this.bgSoundService.pause();
  }
}
