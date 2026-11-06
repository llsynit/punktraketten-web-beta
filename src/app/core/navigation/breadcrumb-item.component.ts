import { Component, Input } from '@angular/core';

@Component({
    selector: 'breadcrumb-item-component',
    templateUrl: './breadcrumb-item.component.html',
    styleUrls: ['./breadcrumb.component.scss'],
    standalone: false
})
export class BreadcrumbItemComponent {
  @Input()
  public url: string;

  @Input()
  public name: string;

  @Input()
  public showAsLink: boolean = false;

  @Input()
  public showRocket: boolean = false;
}