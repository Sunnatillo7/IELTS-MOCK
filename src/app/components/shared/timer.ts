import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-timer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex items-center space-x-3 bg-white rounded-xl shadow-md px-4 py-3">
      <div class="p-2 rounded-lg" [ngClass]="isWarning ? 'bg-red-100' : 'bg-blue-100'">
        <svg class="w-6 h-6" [ngClass]="isWarning ? 'text-red-600 timer-warning' : 'text-blue-600'" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div>
        <p class="text-xs text-gray-500 font-medium">Time Remaining</p>
        <p class="text-xl font-bold" [ngClass]="isWarning ? 'text-red-600 timer-warning' : 'text-gray-800'">
          {{ formattedTime }}
        </p>
      </div>
    </div>
  `
})
export class TimerComponent implements OnInit, OnDestroy {
  @Input() minutes: number = 20;
  @Input() autoStart: boolean = true;
  @Output() timeUp = new EventEmitter<void>();
  @Output() tick = new EventEmitter<number>();

  private intervalId: any;
  remainingSeconds: number = 0;
  isRunning: boolean = false;

  get formattedTime(): string {
    const mins = Math.floor(this.remainingSeconds / 60);
    const secs = this.remainingSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  get isWarning(): boolean {
    return this.remainingSeconds <= 60 && this.remainingSeconds > 0;
  }

  ngOnInit() {
    this.remainingSeconds = this.minutes * 60;
    if (this.autoStart) {
      this.start();
    }
  }

  ngOnDestroy() {
    this.stop();
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.intervalId = setInterval(() => {
      if (this.remainingSeconds > 0) {
        this.remainingSeconds--;
        this.tick.emit(this.remainingSeconds);
      } else {
        this.stop();
        this.timeUp.emit();
      }
    }, 1000);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
  }

  reset() {
    this.stop();
    this.remainingSeconds = this.minutes * 60;
  }
}
