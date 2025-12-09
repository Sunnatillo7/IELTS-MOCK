import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TimerComponent } from '../../../components/shared/timer';
import { WRITING_TASKS, WritingTask, USEFUL_PHRASES } from '../../../data/writing-data';

@Component({
  selector: 'app-writing',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TimerComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <div class="bg-white shadow-sm sticky top-16 z-40">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div class="flex items-center space-x-4">
              <a routerLink="/practice" class="text-gray-500 hover:text-gray-700">
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
              </a>
              <div>
                <h1 class="text-xl font-bold text-gray-900">Writing Practice</h1>
                @if (testStarted()) {
                  <p class="text-sm text-gray-500">{{ tasks[currentTaskIndex()].title }}</p>
                }
              </div>
            </div>
            @if (testStarted() && !testCompleted()) {
              <div class="flex items-center space-x-4">
                <app-timer
                  [minutes]="tasks[currentTaskIndex()].timeLimit"
                  (timeUp)="onTimeUp()">
                </app-timer>
              </div>
            }
          </div>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        @if (!testStarted()) {
          <!-- Task Selection -->
          <div class="max-w-4xl mx-auto">
            <!-- Task Type Tabs -->
            <div class="flex space-x-2 mb-6">
              <button
                (click)="filterType.set('all')"
                class="px-4 py-2 rounded-lg font-medium transition-colors"
                [ngClass]="filterType() === 'all' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'">
                All Tasks
              </button>
              <button
                (click)="filterType.set('task1')"
                class="px-4 py-2 rounded-lg font-medium transition-colors"
                [ngClass]="filterType() === 'task1' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'">
                Task 1
              </button>
              <button
                (click)="filterType.set('task2')"
                class="px-4 py-2 rounded-lg font-medium transition-colors"
                [ngClass]="filterType() === 'task2' ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'">
                Task 2
              </button>
            </div>

            <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 class="text-2xl font-bold text-gray-900 mb-6">Select a Writing Task</h2>
              <div class="space-y-4">
                @for (task of filteredTasks(); track task.id) {
                  <button
                    (click)="selectTask(tasks.indexOf(task))"
                    class="w-full text-left p-6 rounded-xl border-2 transition-all"
                    [ngClass]="currentTaskIndex() === tasks.indexOf(task)
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'">
                    <div class="flex items-start justify-between">
                      <div class="flex-1">
                        <div class="flex items-center space-x-2 mb-2">
                          <span class="px-2 py-1 rounded text-xs font-medium"
                                [ngClass]="task.type === 'task1' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'">
                            {{ task.type | uppercase }}
                          </span>
                          <span class="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800">
                            {{ task.category | titlecase }}
                          </span>
                        </div>
                        <h3 class="font-semibold text-gray-900">{{ task.title }}</h3>
                        <p class="text-sm text-gray-500 mt-1">{{ task.description }}</p>
                        <p class="text-sm text-gray-400 mt-2">
                          {{ task.wordLimit.min }}-{{ task.wordLimit.max }} words | {{ task.timeLimit }} minutes
                        </p>
                      </div>
                    </div>
                  </button>
                }
              </div>
              <button
                (click)="startTest()"
                class="mt-8 w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                Start Writing Task
              </button>
            </div>
          </div>
        } @else if (!testCompleted()) {
          <!-- Writing Interface -->
          <div class="grid lg:grid-cols-2 gap-8">
            <!-- Task Panel -->
            <div class="space-y-6">
              <div class="bg-white rounded-2xl shadow-lg p-6 lg:p-8">
                <div class="flex items-center space-x-2 mb-4">
                  <span class="px-2 py-1 rounded text-xs font-medium"
                        [ngClass]="tasks[currentTaskIndex()].type === 'task1' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'">
                    {{ tasks[currentTaskIndex()].type | uppercase }}
                  </span>
                  <span class="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800">
                    {{ tasks[currentTaskIndex()].category | titlecase }}
                  </span>
                </div>
                <h2 class="text-xl font-bold text-gray-900 mb-4">{{ tasks[currentTaskIndex()].title }}</h2>
                <div class="prose prose-gray max-w-none mb-6">
                  <p class="text-gray-700 whitespace-pre-line">{{ tasks[currentTaskIndex()].prompt }}</p>
                </div>

                <!-- Chart Display for Task 1 -->
                @if (tasks[currentTaskIndex()].chartData) {
                  <div class="bg-gray-50 rounded-xl p-4 mb-6">
                    <h3 class="text-sm font-medium text-gray-700 mb-3">{{ tasks[currentTaskIndex()].chartData.title }}</h3>
                    @if (tasks[currentTaskIndex()].chartData.type === 'bar' || tasks[currentTaskIndex()].chartData.type === 'line') {
                      <div class="overflow-x-auto">
                        <table class="min-w-full text-sm">
                          <thead>
                            <tr>
                              <th class="text-left py-2 px-3 bg-gray-200 rounded-tl-lg">Age/Year</th>
                              @for (dataset of tasks[currentTaskIndex()].chartData.datasets; track dataset.label) {
                                <th class="text-center py-2 px-3 bg-gray-200">{{ dataset.label }}</th>
                              }
                            </tr>
                          </thead>
                          <tbody>
                            @for (label of tasks[currentTaskIndex()].chartData.labels; track label; let i = $index) {
                              <tr class="border-b border-gray-100">
                                <td class="py-2 px-3 font-medium">{{ label }}</td>
                                @for (dataset of tasks[currentTaskIndex()].chartData.datasets; track dataset.label) {
                                  <td class="text-center py-2 px-3">{{ dataset.data[i] }}{{ tasks[currentTaskIndex()].chartData.type === 'line' ? '°C' : '%' }}</td>
                                }
                              </tr>
                            }
                          </tbody>
                        </table>
                      </div>
                    } @else if (tasks[currentTaskIndex()].chartData.type === 'pie') {
                      <div class="grid grid-cols-2 gap-4">
                        @for (chart of tasks[currentTaskIndex()].chartData.charts; track chart.year) {
                          <div>
                            <h4 class="font-medium text-gray-800 mb-2">{{ chart.year }}</h4>
                            <div class="space-y-1">
                              @for (item of chart.data; track item.label) {
                                <div class="flex justify-between text-sm">
                                  <span>{{ item.label }}</span>
                                  <span class="font-medium">{{ item.value }}%</span>
                                </div>
                              }
                            </div>
                          </div>
                        }
                      </div>
                    }
                  </div>
                }

                <div class="text-sm text-gray-500">
                  <p>Word limit: {{ tasks[currentTaskIndex()].wordLimit.min }}-{{ tasks[currentTaskIndex()].wordLimit.max }} words</p>
                </div>
              </div>

              <!-- Tips -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h3 class="font-bold text-gray-900 mb-4">Writing Tips</h3>
                <ul class="space-y-2">
                  @for (tip of tasks[currentTaskIndex()].tips; track tip) {
                    <li class="flex items-start space-x-2 text-sm text-gray-600">
                      <svg class="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{{ tip }}</span>
                    </li>
                  }
                </ul>
              </div>

              <!-- Useful Phrases -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h3 class="font-bold text-gray-900 mb-4">Useful Phrases</h3>
                <div class="space-y-3">
                  @for (category of phraseCategories; track category) {
                    <details class="group">
                      <summary class="cursor-pointer text-sm font-medium text-gray-700 hover:text-purple-600">
                        {{ category.name }}
                      </summary>
                      <ul class="mt-2 ml-4 space-y-1 text-sm text-gray-600">
                        @for (phrase of category.phrases; track phrase) {
                          <li class="cursor-pointer hover:text-purple-600" (click)="insertPhrase(phrase)">{{ phrase }}</li>
                        }
                      </ul>
                    </details>
                  }
                </div>
              </div>
            </div>

            <!-- Writing Panel -->
            <div class="space-y-6">
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <div class="flex items-center justify-between mb-4">
                  <h3 class="font-bold text-gray-900">Your Response</h3>
                  <span class="text-sm"
                        [ngClass]="wordCountClass()">
                    {{ wordCount() }} words
                  </span>
                </div>
                <textarea
                  [(ngModel)]="userResponse"
                  placeholder="Start writing your response here..."
                  class="w-full h-96 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none"
                  (input)="updateWordCount()">
                </textarea>

                <!-- Word Count Progress -->
                <div class="mt-4">
                  <div class="flex justify-between text-sm text-gray-500 mb-1">
                    <span>Min: {{ tasks[currentTaskIndex()].wordLimit.min }}</span>
                    <span>Max: {{ tasks[currentTaskIndex()].wordLimit.max }}</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="h-2 rounded-full transition-all"
                         [ngClass]="wordCountBarClass()"
                         [style.width.%]="wordCountPercentage()"></div>
                  </div>
                </div>
              </div>

              <button
                (click)="submitTest()"
                class="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                Submit Response
              </button>
            </div>
          </div>
        } @else {
          <!-- Results -->
          <div class="max-w-4xl mx-auto">
            <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div class="text-center mb-8">
                <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-purple-100 flex items-center justify-center">
                  <svg class="w-10 h-10 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h2 class="text-2xl font-bold text-gray-900 mb-2">Writing Submitted!</h2>
                <p class="text-gray-500">You wrote {{ wordCount() }} words</p>
              </div>

              <!-- Your Response -->
              <div class="mb-8">
                <h3 class="font-bold text-gray-900 mb-4">Your Response</h3>
                <div class="bg-gray-50 rounded-xl p-6">
                  <p class="text-gray-700 whitespace-pre-wrap">{{ userResponse || 'No response submitted' }}</p>
                </div>
              </div>

              <!-- Sample Answer -->
              @if (tasks[currentTaskIndex()].sampleAnswer) {
                <div class="mb-8">
                  <h3 class="font-bold text-gray-900 mb-4">Sample Answer</h3>
                  <div class="bg-green-50 border border-green-200 rounded-xl p-6">
                    <p class="text-gray-700 whitespace-pre-wrap">{{ tasks[currentTaskIndex()].sampleAnswer }}</p>
                  </div>
                </div>
              }

              <!-- Self-Assessment -->
              <div class="mb-8 p-6 bg-purple-50 rounded-xl">
                <h3 class="font-bold text-gray-900 mb-4">Self-Assessment Checklist</h3>
                <div class="space-y-3">
                  <label class="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" class="w-5 h-5 rounded text-purple-600">
                    <span class="text-gray-700">Did I address all parts of the task?</span>
                  </label>
                  <label class="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" class="w-5 h-5 rounded text-purple-600">
                    <span class="text-gray-700">Is my response well-organized with clear paragraphs?</span>
                  </label>
                  <label class="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" class="w-5 h-5 rounded text-purple-600">
                    <span class="text-gray-700">Did I use a variety of vocabulary?</span>
                  </label>
                  <label class="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" class="w-5 h-5 rounded text-purple-600">
                    <span class="text-gray-700">Did I use a range of grammatical structures?</span>
                  </label>
                  <label class="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" class="w-5 h-5 rounded text-purple-600">
                    <span class="text-gray-700">Did I meet the word count requirement?</span>
                  </label>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row gap-4">
                <button
                  (click)="retryTest()"
                  class="flex-1 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                  Try Another Task
                </button>
                <a routerLink="/practice"
                   class="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl text-center hover:shadow-lg transition-all">
                  Back to Practice
                </a>
              </div>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class WritingComponent {
  tasks = WRITING_TASKS;
  currentTaskIndex = signal(0);
  testStarted = signal(false);
  testCompleted = signal(false);
  filterType = signal<'all' | 'task1' | 'task2'>('all');
  userResponse = '';
  wordCount = signal(0);

  phraseCategories = [
    { name: 'Introduction', phrases: USEFUL_PHRASES.introduction },
    { name: 'Presenting Views', phrases: USEFUL_PHRASES.presenting_views },
    { name: 'Contrasting Views', phrases: USEFUL_PHRASES.contrasting_views },
    { name: 'Giving Opinion', phrases: USEFUL_PHRASES.giving_opinion },
    { name: 'Conclusion', phrases: USEFUL_PHRASES.conclusion },
    { name: 'Adding Examples', phrases: USEFUL_PHRASES.adding_examples }
  ];

  filteredTasks = computed(() => {
    if (this.filterType() === 'all') return this.tasks;
    return this.tasks.filter(t => t.type === this.filterType());
  });

  wordCountPercentage = computed(() => {
    const task = this.tasks[this.currentTaskIndex()];
    const percentage = (this.wordCount() / task.wordLimit.max) * 100;
    return Math.min(percentage, 100);
  });

  wordCountClass = computed(() => {
    const task = this.tasks[this.currentTaskIndex()];
    const count = this.wordCount();
    if (count < task.wordLimit.min) return 'text-yellow-600';
    if (count > task.wordLimit.max) return 'text-red-600';
    return 'text-green-600';
  });

  wordCountBarClass = computed(() => {
    const task = this.tasks[this.currentTaskIndex()];
    const count = this.wordCount();
    if (count < task.wordLimit.min) return 'bg-yellow-500';
    if (count > task.wordLimit.max) return 'bg-red-500';
    return 'bg-green-500';
  });

  selectTask(index: number) {
    this.currentTaskIndex.set(index);
  }

  startTest() {
    this.testStarted.set(true);
    this.userResponse = '';
    this.wordCount.set(0);
  }

  updateWordCount() {
    const words = this.userResponse.trim().split(/\s+/).filter(w => w.length > 0);
    this.wordCount.set(words.length);
  }

  insertPhrase(phrase: string) {
    this.userResponse += (this.userResponse ? ' ' : '') + phrase;
    this.updateWordCount();
  }

  onTimeUp() {
    this.submitTest();
  }

  submitTest() {
    this.testCompleted.set(true);
  }

  retryTest() {
    this.testStarted.set(false);
    this.testCompleted.set(false);
    this.userResponse = '';
    this.wordCount.set(0);
  }
}
