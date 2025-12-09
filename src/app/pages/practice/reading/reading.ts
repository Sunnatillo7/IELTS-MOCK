import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TimerComponent } from '../../../components/shared/timer';
import { ProgressBarComponent } from '../../../components/shared/progress-bar';
import { READING_PASSAGES, ReadingPassage, ReadingQuestion } from '../../../data/reading-data';

@Component({
  selector: 'app-reading',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TimerComponent, ProgressBarComponent],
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
                <h1 class="text-xl font-bold text-gray-900">Reading Practice</h1>
                <p class="text-sm text-gray-500">{{ passages[currentPassageIndex()].title }}</p>
              </div>
            </div>
            <div class="flex items-center space-x-4">
              @if (testStarted() && !testCompleted()) {
                <app-timer
                  [minutes]="passages[currentPassageIndex()].timeLimit"
                  (timeUp)="onTimeUp()">
                </app-timer>
              }
            </div>
          </div>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        @if (!testStarted()) {
          <!-- Passage Selection -->
          <div class="max-w-4xl mx-auto">
            <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <h2 class="text-2xl font-bold text-gray-900 mb-6">Select a Reading Passage</h2>
              <div class="space-y-4">
                @for (passage of passages; track passage.id) {
                  <button
                    (click)="selectPassage(passages.indexOf(passage))"
                    class="w-full text-left p-6 rounded-xl border-2 transition-all"
                    [ngClass]="currentPassageIndex() === passages.indexOf(passage)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'">
                    <div class="flex items-center justify-between">
                      <div>
                        <h3 class="font-semibold text-gray-900">{{ passage.title }}</h3>
                        <p class="text-sm text-gray-500 mt-1">{{ passage.questions.length }} questions | {{ passage.timeLimit }} minutes</p>
                      </div>
                      <span class="px-3 py-1 rounded-full text-sm font-medium"
                            [ngClass]="{
                              'bg-green-100 text-green-800': passage.difficulty === 'easy',
                              'bg-yellow-100 text-yellow-800': passage.difficulty === 'medium',
                              'bg-red-100 text-red-800': passage.difficulty === 'hard'
                            }">
                        {{ passage.difficulty | titlecase }}
                      </span>
                    </div>
                  </button>
                }
              </div>
              <button
                (click)="startTest()"
                class="mt-8 w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                Start Reading Test
              </button>
            </div>
          </div>
        } @else if (!testCompleted()) {
          <!-- Test Interface -->
          <div class="grid lg:grid-cols-2 gap-8">
            <!-- Passage Panel -->
            <div class="bg-white rounded-2xl shadow-lg p-6 lg:p-8 max-h-[calc(100vh-200px)] overflow-y-auto">
              <h2 class="text-xl font-bold text-gray-900 mb-4">{{ passages[currentPassageIndex()].title }}</h2>
              <div class="prose prose-gray max-w-none">
                <p class="text-gray-700 leading-relaxed whitespace-pre-line">{{ passages[currentPassageIndex()].passage }}</p>
              </div>
            </div>

            <!-- Questions Panel -->
            <div class="space-y-6">
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <app-progress-bar
                  [current]="answeredCount()"
                  [total]="passages[currentPassageIndex()].questions.length"
                  label="Questions Answered"
                  color="blue">
                </app-progress-bar>
              </div>

              <div class="bg-white rounded-2xl shadow-lg p-6 lg:p-8 max-h-[calc(100vh-350px)] overflow-y-auto">
                <div class="space-y-8">
                  @for (question of passages[currentPassageIndex()].questions; track question.id; let i = $index) {
                    <div class="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                      <p class="font-medium text-gray-900 mb-4">
                        <span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-600 text-sm font-bold mr-2">{{ i + 1 }}</span>
                        {{ question.question }}
                      </p>

                      @if (question.type === 'multiple-choice' || question.type === 'true-false-not-given' || question.type === 'matching') {
                        <div class="space-y-2 ml-9">
                          @for (option of question.options; track option) {
                            <label class="flex items-center p-3 rounded-lg border cursor-pointer transition-all"
                                   [ngClass]="userAnswers()[question.id] === option
                                     ? 'border-blue-500 bg-blue-50'
                                     : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'">
                              <input
                                type="radio"
                                [name]="'question-' + question.id"
                                [value]="option"
                                (change)="setAnswer(question.id, option)"
                                [checked]="userAnswers()[question.id] === option"
                                class="mr-3">
                              <span class="text-gray-700">{{ option }}</span>
                            </label>
                          }
                        </div>
                      } @else if (question.type === 'fill-blank') {
                        <div class="ml-9">
                          <input
                            type="text"
                            [placeholder]="'Type your answer...'"
                            [value]="userAnswers()[question.id] || ''"
                            (input)="setAnswer(question.id, $any($event.target).value)"
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        </div>
                      }
                    </div>
                  }
                </div>
              </div>

              <button
                (click)="submitTest()"
                [disabled]="answeredCount() === 0"
                class="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
                Submit Answers
              </button>
            </div>
          </div>
        } @else {
          <!-- Results -->
          <div class="max-w-4xl mx-auto">
            <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
              <div class="text-center mb-8">
                <div class="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
                     [ngClass]="scorePercentage() >= 70 ? 'bg-green-100' : scorePercentage() >= 50 ? 'bg-yellow-100' : 'bg-red-100'">
                  <span class="text-3xl font-bold"
                        [ngClass]="scorePercentage() >= 70 ? 'text-green-600' : scorePercentage() >= 50 ? 'text-yellow-600' : 'text-red-600'">
                    {{ score() }}/{{ passages[currentPassageIndex()].questions.length }}
                  </span>
                </div>
                <h2 class="text-2xl font-bold text-gray-900 mb-2">Test Completed!</h2>
                <p class="text-gray-500">You scored {{ scorePercentage() }}%</p>
              </div>

              <div class="space-y-6">
                <h3 class="text-lg font-bold text-gray-900">Review Your Answers</h3>
                @for (question of passages[currentPassageIndex()].questions; track question.id; let i = $index) {
                  <div class="p-4 rounded-xl"
                       [ngClass]="isCorrect(question) ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'">
                    <div class="flex items-start justify-between mb-2">
                      <p class="font-medium text-gray-900">
                        <span class="inline-flex items-center justify-center w-6 h-6 rounded-full text-sm font-bold mr-2"
                              [ngClass]="isCorrect(question) ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'">
                          {{ i + 1 }}
                        </span>
                        {{ question.question }}
                      </p>
                      @if (isCorrect(question)) {
                        <svg class="w-6 h-6 text-green-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                      } @else {
                        <svg class="w-6 h-6 text-red-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      }
                    </div>
                    <div class="ml-8 text-sm space-y-1">
                      <p>
                        <span class="text-gray-500">Your answer:</span>
                        <span class="ml-2 font-medium" [ngClass]="isCorrect(question) ? 'text-green-700' : 'text-red-700'">
                          {{ userAnswers()[question.id] || 'No answer' }}
                        </span>
                      </p>
                      @if (!isCorrect(question)) {
                        <p>
                          <span class="text-gray-500">Correct answer:</span>
                          <span class="ml-2 font-medium text-green-700">{{ question.correctAnswer }}</span>
                        </p>
                      }
                      @if (question.explanation) {
                        <p class="text-gray-600 mt-2 p-2 bg-white/50 rounded">{{ question.explanation }}</p>
                      }
                    </div>
                  </div>
                }
              </div>

              <div class="flex flex-col sm:flex-row gap-4 mt-8">
                <button
                  (click)="retryTest()"
                  class="flex-1 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                  Try Again
                </button>
                <a routerLink="/practice"
                   class="flex-1 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl text-center hover:shadow-lg transition-all">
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
export class ReadingComponent {
  passages = READING_PASSAGES;
  currentPassageIndex = signal(0);
  testStarted = signal(false);
  testCompleted = signal(false);
  userAnswers = signal<Record<number, string>>({});

  answeredCount = computed(() => Object.keys(this.userAnswers()).length);

  score = computed(() => {
    const passage = this.passages[this.currentPassageIndex()];
    return passage.questions.filter(q => this.isCorrect(q)).length;
  });

  scorePercentage = computed(() => {
    const passage = this.passages[this.currentPassageIndex()];
    return Math.round((this.score() / passage.questions.length) * 100);
  });

  selectPassage(index: number) {
    this.currentPassageIndex.set(index);
  }

  startTest() {
    this.testStarted.set(true);
    this.userAnswers.set({});
  }

  setAnswer(questionId: number, answer: string) {
    this.userAnswers.update(answers => ({ ...answers, [questionId]: answer }));
  }

  isCorrect(question: ReadingQuestion): boolean {
    const userAnswer = this.userAnswers()[question.id];
    if (!userAnswer) return false;
    return userAnswer.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();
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
    this.userAnswers.set({});
  }
}
