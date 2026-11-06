import { Component, OnDestroy, OnInit } from '@angular/core';
import { NavigationService } from '../core/navigation/navigation.service';

@Component({
    selector: 'app-not-found',
    templateUrl: './not-found.component.html',
    standalone: false
})
export class NotFoundComponent implements OnInit, OnDestroy {

  constructor(private navigationService: NavigationService) {
  }

  ngOnInit() {
    this.navigationService.setPageNotFound(true);
  }

  ngOnDestroy() {
    this.navigationService.setPageNotFound(false);
  }
}