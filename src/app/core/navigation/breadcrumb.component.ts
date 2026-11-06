import { Component, Input, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { StudentContentQueries } from 'src/app/home/state/student-content.queries';

@Component({
  selector: 'breadcrumb-component',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss'],
  standalone: false
})
export class BreadcrumbComponent {
  public breadcrumbs$: Observable<any[]> =
    inject(Store).select(StudentContentQueries.breadcrumbs());

  @Input()
  activeLevel: string | null;
}