import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-chip',
    template: `
    <div class="badge badge-info gap-2 max-w-xs truncate" [title]="title">
      {{ text }}
    </div>
  `,
    styles: [],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ChipComponent {
  @Input('text') text: string = '';
  @Input('title') title: string = '';
}
