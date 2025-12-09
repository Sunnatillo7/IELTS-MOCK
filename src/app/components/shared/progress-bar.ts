import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-full">
      <div class="flex justify-between items-center mb-2">
        <span class="text-sm font-medium text-gray-700">{{ label }}</span>
        <span class="text-sm font-medium text-gray-700">{{ current }}/{{ total }}</span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
        <div
          class="h-2.5 rounded-full progress-bar"
          [ngClass]="colorClass"
          [style.width.%]="percentage">
        </div>
      </div>
    </div>
  `
})
export class ProgressBarComponent {
  @Input() current: number = 0;
  @Input() total: number = 100;
  @Input() label: string = 'Progress';
  @Input() color: 'blue' | 'green' | 'yellow' | 'red' = 'blue';

  get percentage(): number {
    return this.total > 0 ? (this.current / this.total) * 100 : 0;
  }

  get colorClass(): string {
    const colors = {
      blue: 'bg-blue-600',
      green: 'bg-green-600',
      yellow: 'bg-yellow-500',
      red: 'bg-red-600'
    };
    return colors[this.color];
  }
}
