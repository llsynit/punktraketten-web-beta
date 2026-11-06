import { Component, OnInit, inject } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngxs/store';
import { Observable, take } from 'rxjs';
import { NavigationService } from '../core/navigation/navigation.service';
import { BlockModel } from '../home/models/block.model';
import { StudentContentQueries } from '../home/state/student-content.queries';
@UntilDestroy()
@Component({
    templateUrl: './area-location.component.html',
    standalone: false
})
export class AreaLocationComponent implements OnInit {

  public blocks$: Observable<BlockModel[]> = inject(Store).select(StudentContentQueries.blocks());

  constructor(private state$: Store, private navigationService: NavigationService) {
  }

  ngOnInit(): void {
    this.state$.select(StudentContentQueries.selectedArea()).pipe(
      take(1),
      untilDestroyed(this)
    ).subscribe(area => {
      if (area === null) {
        this.navigationService.changeArea();
      }
    });
  }
}
