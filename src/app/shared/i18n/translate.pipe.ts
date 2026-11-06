import { ChangeDetectorRef, OnDestroy, Pipe, PipeTransform } from '@angular/core';
import { Subscription } from 'rxjs';
import { TranslationService } from './translation.service';

@Pipe({ name: 'translate', pure: false, standalone: false })
export class TranslatePipe implements PipeTransform, OnDestroy {
  private key?: string;
  private subscription?: Subscription;
  private value = '';

  constructor(private readonly translations: TranslationService, private readonly cdr: ChangeDetectorRef) {}

  transform(key: string): string {
    if (key !== this.key) {
      this.subscription?.unsubscribe();
      this.key = key;
      this.value = key;
      this.subscription = this.translations.translate$(key).subscribe(value => {
        this.value = value;
        this.cdr.markForCheck();
      });
    }
    return this.value;
  }

  ngOnDestroy(): void { this.subscription?.unsubscribe(); }
}
