import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-skill-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <a [routerLink]="link" class="block group">
      <div class="bg-white rounded-2xl shadow-lg overflow-hidden card-hover border border-gray-100">
        <div class="p-6">
          <div class="flex items-center justify-between mb-4">
            <div class="p-3 rounded-xl" [ngClass]="iconBgClass">
              <ng-content select="[icon]"></ng-content>
            </div>
            <svg class="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-2">{{ title }}</h3>
          <p class="text-gray-500 text-sm mb-4">{{ description }}</p>
          <div class="flex items-center justify-between">
            <span class="text-sm font-medium" [ngClass]="textColorClass">{{ itemCount }} items</span>
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium" [ngClass]="badgeClass">
              {{ difficulty }}
            </span>
          </div>
        </div>
      </div>
    </a>
  `
})
export class SkillCardComponent {
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() link: string = '';
  @Input() itemCount: number = 0;
  @Input() difficulty: string = 'All Levels';
  @Input() color: 'blue' | 'green' | 'purple' | 'orange' = 'blue';

  get iconBgClass(): string {
    const classes = {
      blue: 'bg-blue-100',
      green: 'bg-green-100',
      purple: 'bg-purple-100',
      orange: 'bg-orange-100'
    };
    return classes[this.color];
  }

  get textColorClass(): string {
    const classes = {
      blue: 'text-blue-600',
      green: 'text-green-600',
      purple: 'text-purple-600',
      orange: 'text-orange-600'
    };
    return classes[this.color];
  }

  get badgeClass(): string {
    const classes = {
      blue: 'bg-blue-100 text-blue-800',
      green: 'bg-green-100 text-green-800',
      purple: 'bg-purple-100 text-purple-800',
      orange: 'bg-orange-100 text-orange-800'
    };
    return classes[this.color];
  }
}
