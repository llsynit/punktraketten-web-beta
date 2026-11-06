import { Component, EventEmitter, Output } from "@angular/core";

@Component({
    template: '',
    standalone: false
})
export class ExerciseTypeBase {
  @Output()
  public answered = new EventEmitter<boolean>();
}
