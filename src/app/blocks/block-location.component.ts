import { Component } from '@angular/core';
import { UntilDestroy } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    templateUrl: './block-location.component.html',
    standalone: false
})
export class BlockLocationComponent {
}
