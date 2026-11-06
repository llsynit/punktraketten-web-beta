import { Component, Input, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { LearnItemModel } from 'src/app/learn/models/learn-item.model';
import { LearnSectionModel } from 'src/app/learn/models/learn-section.model';
import { LearnContentQueries } from 'src/app/learn/state/learn-content.queries';

@Component({
    selector: 'learn-breadcrumb-component',
    templateUrl: './learn-breadcrumb.component.html',
    styleUrls: ['./breadcrumb.component.scss'],
    standalone: false
})
export class LearnBreadcrumbComponent {

  public selectedSection$: Observable<LearnSectionModel | null> = inject(Store).select(LearnContentQueries.selectedSection());

  public selectedItem$: Observable<LearnItemModel | null> = inject(Store).select(LearnContentQueries.selectedItem());

  @Input()
  public activeLevel: string | null;

  public get isSection() {
    return this.activeLevel === 'section';
  }

  public get inTestLab() {
    return this.activeLevel === null;
  }
}
