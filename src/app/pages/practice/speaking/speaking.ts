import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SPEAKING_TOPICS } from '../../../data/speaking-data';

@Component({
  selector: 'app-speaking',
  standalone: true,
  imports: [CommonModule, RouterLink],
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
                <h1 class="text-xl font-bold text-gray-900">Speaking Practice</h1>
                @if (practiceStarted()) {
                  <p class="text-sm text-gray-500">Part {{ topics[currentTopicIndex()].part }} - {{ topics[currentTopicIndex()].topic }}</p>
                }
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        @if (!practiceStarted()) {
          <!-- Topic Selection -->
          <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Select a Speaking Topic</h2>

            <!-- Part Tabs -->
            <div class="flex space-x-2 mb-6">
              <button
                (click)="filterPart.set(0)"
                class="px-4 py-2 rounded-lg font-medium transition-colors"
                [ngClass]="filterPart() === 0 ? 'bg-orange-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border'">
                All Parts
              </button>
              <button
                (click)="filterPart.set(1)"
                class="px-4 py-2 rounded-lg font-medium transition-colors"
                [ngClass]="filterPart() === 1 ? 'bg-orange-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border'">
                Part 1
              </button>
              <button
                (click)="filterPart.set(2)"
                class="px-4 py-2 rounded-lg font-medium transition-colors"
                [ngClass]="filterPart() === 2 ? 'bg-orange-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border'">
                Part 2
              </button>
              <button
                (click)="filterPart.set(3)"
                class="px-4 py-2 rounded-lg font-medium transition-colors"
                [ngClass]="filterPart() === 3 ? 'bg-orange-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50 border'">
                Part 3
              </button>
            </div>

            <!-- Part Descriptions -->
            <div class="mb-6 p-4 bg-gray-50 rounded-xl">
              <div class="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <h4 class="font-semibold text-gray-800">Part 1: Introduction</h4>
                  <p class="text-gray-600">Familiar topics about yourself, home, work, etc. (4-5 minutes)</p>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-800">Part 2: Long Turn</h4>
                  <p class="text-gray-600">Speak for 1-2 minutes on a topic card after 1 minute preparation</p>
                </div>
                <div>
                  <h4 class="font-semibold text-gray-800">Part 3: Discussion</h4>
                  <p class="text-gray-600">Abstract questions related to Part 2 topic (4-5 minutes)</p>
                </div>
              </div>
            </div>

            <div class="space-y-4">
              @for (topic of filteredTopics(); track topic.id) {
                <button
                  (click)="selectTopic(topics.indexOf(topic))"
                  class="w-full text-left p-6 rounded-xl border-2 transition-all"
                  [ngClass]="currentTopicIndex() === topics.indexOf(topic)
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 hover:border-orange-300 hover:bg-gray-50'">
                  <div class="flex items-center justify-between">
                    <div>
                      <div class="flex items-center space-x-2 mb-2">
                        <span class="px-2 py-1 rounded text-xs font-medium bg-orange-100 text-orange-800">
                          Part {{ topic.part }}
                        </span>
                      </div>
                      <h3 class="font-semibold text-gray-900">{{ topic.topic }}</h3>
                      <p class="text-sm text-gray-500 mt-1">{{ topic.questions.length }} questions</p>
                    </div>
                    <svg class="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
              }
            </div>

            <div class="mt-6 p-4 bg-blue-50 rounded-xl">
              <div class="flex items-start space-x-3">
                <svg class="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p class="text-sm text-blue-800 font-medium">Practice Tips</p>
                  <p class="text-sm text-blue-600 mt-1">
                    Record yourself speaking and compare with the sample answers. Focus on fluency, vocabulary range, and pronunciation.
                  </p>
                </div>
              </div>
            </div>

            <button
              (click)="startPractice()"
              class="mt-8 w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
              Start Speaking Practice
            </button>
          </div>
        } @else {
          <!-- Practice Interface -->
          <div class="space-y-6">
            <!-- Current Question Card -->
            <div class="bg-white rounded-2xl shadow-lg p-8">
              <div class="flex items-center justify-between mb-6">
                <div class="flex items-center space-x-3">
                  <span class="px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                    Part {{ topics[currentTopicIndex()].part }}
                  </span>
                  <span class="text-gray-500">
                    Question {{ currentQuestionIndex() + 1 }} of {{ topics[currentTopicIndex()].questions.length }}
                  </span>
                </div>
                @if (topics[currentTopicIndex()].part === 2 && isPreparationTime()) {
                  <div class="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg font-medium">
                    Preparation Time: {{ preparationTimeLeft() }}s
                  </div>
                }
              </div>

              <div class="mb-8">
                <h2 class="text-xl md:text-2xl font-bold text-gray-900 whitespace-pre-line">
                  {{ currentQuestion().question }}
                </h2>
              </div>

              <!-- Timer for speaking -->
              @if (!isPreparationTime()) {
                <div class="mb-6">
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-sm text-gray-500">Speaking time</span>
                    <span class="text-sm font-medium"
                          [ngClass]="speakingTimeLeft() <= 10 ? 'text-red-600 timer-warning' : 'text-gray-700'">
                      {{ formatTime(speakingTimeLeft()) }}
                    </span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="h-2 rounded-full transition-all"
                         [ngClass]="speakingTimeLeft() <= 10 ? 'bg-red-500' : 'bg-orange-500'"
                         [style.width.%]="speakingTimePercentage()"></div>
                  </div>
                </div>
              }

              <!-- Recording Status -->
              <div class="flex items-center justify-center mb-6">
                @if (isRecording()) {
                  <div class="flex items-center space-x-3 px-6 py-3 bg-red-100 rounded-full">
                    <div class="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
                    <span class="text-red-700 font-medium">Recording... Speak now!</span>
                  </div>
                } @else if (isPreparationTime()) {
                  <div class="flex items-center space-x-3 px-6 py-3 bg-blue-100 rounded-full">
                    <svg class="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span class="text-blue-700 font-medium">Prepare your answer...</span>
                  </div>
                } @else {
                  <div class="flex items-center space-x-3 px-6 py-3 bg-gray-100 rounded-full">
                    <svg class="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                    <span class="text-gray-700 font-medium">Click Start to begin speaking</span>
                  </div>
                }
              </div>

              <!-- Control Buttons -->
              <div class="flex flex-col sm:flex-row gap-4 justify-center">
                @if (!isRecording() && !isPreparationTime()) {
                  <button
                    (click)="startRecording()"
                    class="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                    <span class="flex items-center justify-center space-x-2">
                      <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                      <span>Start Speaking</span>
                    </span>
                  </button>
                } @else if (isRecording()) {
                  <button
                    (click)="stopRecording()"
                    class="px-8 py-3 bg-red-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all">
                    <span class="flex items-center justify-center space-x-2">
                      <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <rect x="6" y="6" width="12" height="12" rx="2" />
                      </svg>
                      <span>Stop</span>
                    </span>
                  </button>
                }
                <button
                  (click)="toggleSampleAnswer()"
                  class="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                  {{ showSampleAnswer() ? 'Hide Sample Answer' : 'Show Sample Answer' }}
                </button>
              </div>
            </div>

            <!-- Tips -->
            @if (currentQuestion().tips && currentQuestion().tips!.length > 0) {
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h3 class="font-bold text-gray-900 mb-4">Tips for this question</h3>
                <ul class="space-y-2">
                  @for (tip of currentQuestion().tips; track tip) {
                    <li class="flex items-start space-x-2 text-sm text-gray-600">
                      <svg class="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{{ tip }}</span>
                    </li>
                  }
                </ul>
              </div>
            }

            <!-- Sample Answer -->
            @if (showSampleAnswer() && currentQuestion().sampleAnswer) {
              <div class="bg-green-50 border border-green-200 rounded-2xl p-6 animate-fade-in">
                <h3 class="font-bold text-green-800 mb-4">Sample Answer</h3>
                <p class="text-green-700 whitespace-pre-line">{{ currentQuestion().sampleAnswer }}</p>
              </div>
            }

            <!-- Navigation -->
            <div class="flex justify-between">
              <button
                (click)="previousQuestion()"
                [disabled]="currentQuestionIndex() === 0"
                class="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                Previous
              </button>
              @if (currentQuestionIndex() < topics[currentTopicIndex()].questions.length - 1) {
                <button
                  (click)="nextQuestion()"
                  class="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all">
                  Next Question
                </button>
              } @else {
                <button
                  (click)="finishPractice()"
                  class="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all">
                  Finish Practice
                </button>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class SpeakingComponent {
  topics = SPEAKING_TOPICS;
  currentTopicIndex = signal(0);
  currentQuestionIndex = signal(0);
  practiceStarted = signal(false);
  filterPart = signal(0);
  showSampleAnswer = signal(false);
  isRecording = signal(false);
  isPreparationTime = signal(false);
  preparationTimeLeft = signal(60);
  speakingTimeLeft = signal(120);

  private preparationInterval: any;
  private speakingInterval: any;

  filteredTopics = computed(() => {
    if (this.filterPart() === 0) return this.topics;
    return this.topics.filter(t => t.part === this.filterPart());
  });

  currentQuestion = computed(() => {
    return this.topics[this.currentTopicIndex()].questions[this.currentQuestionIndex()];
  });

  speakingTimePercentage = computed(() => {
    const topic = this.topics[this.currentTopicIndex()];
    return (this.speakingTimeLeft() / topic.speakingTime) * 100;
  });

  selectTopic(index: number) {
    this.currentTopicIndex.set(index);
  }

  startPractice() {
    this.practiceStarted.set(true);
    this.currentQuestionIndex.set(0);
    this.resetTimers();

    const topic = this.topics[this.currentTopicIndex()];
    if (topic.part === 2 && topic.preparationTime) {
      this.startPreparationTime();
    }
  }

  startPreparationTime() {
    const topic = this.topics[this.currentTopicIndex()];
    this.isPreparationTime.set(true);
    this.preparationTimeLeft.set(topic.preparationTime || 60);

    this.preparationInterval = setInterval(() => {
      if (this.preparationTimeLeft() > 0) {
        this.preparationTimeLeft.update(t => t - 1);
      } else {
        this.endPreparationTime();
      }
    }, 1000);
  }

  endPreparationTime() {
    clearInterval(this.preparationInterval);
    this.isPreparationTime.set(false);
    this.startRecording();
  }

  startRecording() {
    const topic = this.topics[this.currentTopicIndex()];
    this.isRecording.set(true);
    this.speakingTimeLeft.set(topic.speakingTime);

    this.speakingInterval = setInterval(() => {
      if (this.speakingTimeLeft() > 0) {
        this.speakingTimeLeft.update(t => t - 1);
      } else {
        this.stopRecording();
      }
    }, 1000);
  }

  stopRecording() {
    clearInterval(this.speakingInterval);
    this.isRecording.set(false);
  }

  resetTimers() {
    clearInterval(this.preparationInterval);
    clearInterval(this.speakingInterval);
    this.isRecording.set(false);
    this.isPreparationTime.set(false);
    this.showSampleAnswer.set(false);
  }

  toggleSampleAnswer() {
    this.showSampleAnswer.update(v => !v);
  }

  previousQuestion() {
    this.resetTimers();
    if (this.currentQuestionIndex() > 0) {
      this.currentQuestionIndex.update(i => i - 1);
    }
  }

  nextQuestion() {
    this.resetTimers();
    const topic = this.topics[this.currentTopicIndex()];
    if (this.currentQuestionIndex() < topic.questions.length - 1) {
      this.currentQuestionIndex.update(i => i + 1);

      if (topic.part === 2 && topic.preparationTime) {
        this.startPreparationTime();
      }
    }
  }

  finishPractice() {
    this.resetTimers();
    this.practiceStarted.set(false);
    this.currentQuestionIndex.set(0);
  }

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
}
