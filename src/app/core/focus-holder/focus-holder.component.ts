import { Component, ElementRef, ViewChild } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { FocusService } from './focus.service';

@UntilDestroy()
@Component({
  selector: 'focus-holder',
  templateUrl: './focus-holder.component.html',
  standalone: false
})
export class FocusHolderComponent {

  @ViewChild('focusable') focusableElement: ElementRef;

  public show: boolean = false;

  constructor(private focusService: FocusService) {
    this.focusService.activateFocusHolder$.pipe(
      untilDestroyed(this),
    ).subscribe(() => {
      this.setFocus()
    });
  }

  public setFocus() {
    this.show = true;
    setTimeout(() => this.focusableElement?.nativeElement?.focus(), 0);
  }

  public onBlur() {
    this.show = false;
  }
}
