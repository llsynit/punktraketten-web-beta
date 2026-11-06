import { Injectable } from '@angular/core';
import { Store } from '@ngxs/store';
import { LoadStudentContentAction } from './student-content.action';

@Injectable()
export class StudentContentFacade {
  constructor(private state$: Store) { }

  loadStudentContent(): void {
    this.state$.dispatch(new LoadStudentContentAction());
  }


}
