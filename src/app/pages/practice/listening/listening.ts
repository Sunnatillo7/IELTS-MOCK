import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProgressBarComponent } from '../../../components/shared/progress-bar';
import { LISTENING_SECTIONS, ListeningQuestion } from '../../../data/listening-data';

@Component({
  selector: 'app-listening',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ProgressBarComponent],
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
                <h1 class="text-xl font-bold text-gray-900">Listening Practice</h1>
                <p class="text-sm text-gray-500">{{ sections[currentSectionIndex()].title }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        @if (!testStarted()) {
          <!-- Section Selection -->
          <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Select a Listening Section</h2>
            <div class="space-y-4">
              @for (section of sections; track section.id) {
                <button
                  (click)="selectSection(sections.indexOf(section))"
                  class="w-full text-left p-6 rounded-xl border-2 transition-all"
                  [ngClass]="currentSectionIndex() === sections.indexOf(section)
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'">
                  <div class="flex items-center justify-between">
                    <div>
                      <h3 class="font-semibold text-gray-900">{{ section.title }}</h3>
                      <p class="text-sm text-gray-500 mt-1">{{ section.description }}</p>
                      <p class="text-sm text-gray-400 mt-1">{{ section.questions.length }} questions</p>
                    </div>
                    <span class="px-3 py-1 rounded-full text-sm font-medium"
                          [ngClass]="{
                            'bg-green-100 text-green-800': section.difficulty === 'easy',
                            'bg-yellow-100 text-yellow-800': section.difficulty === 'medium',
                            'bg-red-100 text-red-800': section.difficulty === 'hard'
                          }">
                      {{ section.difficulty | titlecase }}
                    </span>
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
                  <p class="text-sm text-blue-800 font-medium">How it works</p>
                  <p class="text-sm text-blue-600 mt-1">
                    This section uses text-to-speech to simulate the listening experience.
                    Click the play button to hear the audio, then answer the questions. You can replay the audio as needed during practice.
                  </p>
                </div>
              </div>
            </div>

            <button
              (click)="startTest()"
              class="mt-8 w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
              Start Listening Test
            </button>
          </div>
        } @else if (!testCompleted()) {
          <!-- Test Interface -->
          <div class="space-y-6">
            <!-- Audio Player -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
              <div class="flex flex-col md:flex-row items-center gap-6">
                <div class="flex items-center space-x-4">
                  <button
                    (click)="togglePlayPause()"
                    class="w-16 h-16 rounded-full flex items-center justify-center transition-all"
                    [ngClass]="isPlaying() ? 'bg-red-100 hover:bg-red-200' : 'bg-green-100 hover:bg-green-200'">
                    @if (isPlaying()) {
                      <svg class="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    } @else {
                      <svg class="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    }
                  </button>
                  <button
                    (click)="stopAudio()"
                    class="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all">
                    <svg class="w-6 h-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 10h6v4H9z" />
                    </svg>
                  </button>
                </div>
                <div class="flex-1 w-full">
                  <div class="flex items-center justify-between text-sm text-gray-500 mb-2">
                    <span>{{ isPlaying() ? 'Playing...' : 'Click play to start' }}</span>
                    <span>{{ sections[currentSectionIndex()].title }}</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-green-500 h-2 rounded-full transition-all duration-300"
                         [style.width.%]="audioProgress()"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Progress -->
            <div class="bg-white rounded-2xl shadow-lg p-6">
              <app-progress-bar
                [current]="answeredCount()"
                [total]="sections[currentSectionIndex()].questions.length"
                label="Questions Answered"
                color="green">
              </app-progress-bar>
            </div>

            <!-- Questions -->
            <div class="bg-white rounded-2xl shadow-lg p-6 lg:p-8">
              <h3 class="text-lg font-bold text-gray-900 mb-6">Questions</h3>
              <div class="space-y-8">
                @for (question of sections[currentSectionIndex()].questions; track question.id; let i = $index) {
                  <div class="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                    <p class="font-medium text-gray-900 mb-4">
                      <span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-green-100 text-green-600 text-sm font-bold mr-2">{{ i + 1 }}</span>
                      {{ question.question }}
                    </p>

                    @if (question.type === 'multiple-choice') {
                      <div class="space-y-2 ml-9">
                        @for (option of question.options; track option) {
                          <label class="flex items-center p-3 rounded-lg border cursor-pointer transition-all"
                                 [ngClass]="userAnswers()[question.id] === option
                                   ? 'border-green-500 bg-green-50'
                                   : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'">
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
                          placeholder="Type your answer..."
                          [value]="userAnswers()[question.id] || ''"
                          (input)="setAnswer(question.id, $any($event.target).value)"
                          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500">
                      </div>
                    }
                  </div>
                }
              </div>
            </div>

            <button
              (click)="submitTest()"
              [disabled]="answeredCount() === 0"
              class="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
              Submit Answers
            </button>
          </div>
        } @else {
          <!-- Results -->
          <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div class="text-center mb-8">
              <div class="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
                   [ngClass]="scorePercentage() >= 70 ? 'bg-green-100' : scorePercentage() >= 50 ? 'bg-yellow-100' : 'bg-red-100'">
                <span class="text-3xl font-bold"
                      [ngClass]="scorePercentage() >= 70 ? 'text-green-600' : scorePercentage() >= 50 ? 'text-yellow-600' : 'text-red-600'">
                  {{ score() }}/{{ sections[currentSectionIndex()].questions.length }}
                </span>
              </div>
              <h2 class="text-2xl font-bold text-gray-900 mb-2">Test Completed!</h2>
              <p class="text-gray-500">You scored {{ scorePercentage() }}%</p>
            </div>

            <!-- Transcript -->
            <div class="mb-8 p-6 bg-gray-50 rounded-xl">
              <h3 class="font-bold text-gray-900 mb-4">Audio Transcript</h3>
              <p class="text-gray-700 whitespace-pre-line text-sm leading-relaxed">{{ sections[currentSectionIndex()].transcript }}</p>
            </div>

            <!-- Answers Review -->
            <div class="space-y-6">
              <h3 class="text-lg font-bold text-gray-900">Review Your Answers</h3>
              @for (question of sections[currentSectionIndex()].questions; track question.id; let i = $index) {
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
                 class="flex-1 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl text-center hover:shadow-lg transition-all">
                Back to Practice
              </a>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class ListeningComponent {
  sections = LISTENING_SECTIONS;
  currentSectionIndex = signal(0);
  testStarted = signal(false);
  testCompleted = signal(false);
  userAnswers = signal<Record<number, string>>({});
  isPlaying = signal(false);
  audioProgress = signal(0);

  private speechSynthesis = window.speechSynthesis;
  private utterance: SpeechSynthesisUtterance | null = null;

  answeredCount = computed(() => Object.keys(this.userAnswers()).length);

  score = computed(() => {
    const section = this.sections[this.currentSectionIndex()];
    return section.questions.filter(q => this.isCorrect(q)).length;
  });

  scorePercentage = computed(() => {
    const section = this.sections[this.currentSectionIndex()];
    return Math.round((this.score() / section.questions.length) * 100);
  });

  selectSection(index: number) {
    this.currentSectionIndex.set(index);
  }

  startTest() {
    this.testStarted.set(true);
    this.userAnswers.set({});
  }

  togglePlayPause() {
    if (this.isPlaying()) {
      this.pauseAudio();
    } else {
      this.playAudio();
    }
  }

  playAudio() {
    const section = this.sections[this.currentSectionIndex()];

    if (this.utterance && this.speechSynthesis.paused) {
      this.speechSynthesis.resume();
      this.isPlaying.set(true);
      return;
    }

    this.utterance = new SpeechSynthesisUtterance(section.transcript);
    this.utterance.rate = 0.9;
    this.utterance.pitch = 1;

    // Try to use a British English voice
    const voices = this.speechSynthesis.getVoices();
    const britishVoice = voices.find(v => v.lang === 'en-GB') || voices.find(v => v.lang.startsWith('en'));
    if (britishVoice) {
      this.utterance.voice = britishVoice;
    }

    this.utterance.onstart = () => {
      this.isPlaying.set(true);
    };

    this.utterance.onend = () => {
      this.isPlaying.set(false);
      this.audioProgress.set(100);
    };

    this.utterance.onboundary = (event) => {
      const progress = (event.charIndex / section.transcript.length) * 100;
      this.audioProgress.set(progress);
    };

    this.speechSynthesis.speak(this.utterance);
  }

  pauseAudio() {
    this.speechSynthesis.pause();
    this.isPlaying.set(false);
  }

  stopAudio() {
    this.speechSynthesis.cancel();
    this.isPlaying.set(false);
    this.audioProgress.set(0);
    this.utterance = null;
  }

  setAnswer(questionId: number, answer: string) {
    this.userAnswers.update(answers => ({ ...answers, [questionId]: answer }));
  }

  isCorrect(question: ListeningQuestion): boolean {
    const userAnswer = this.userAnswers()[question.id];
    if (!userAnswer) return false;
    return userAnswer.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();
  }

  submitTest() {
    this.stopAudio();
    this.testCompleted.set(true);
  }

  retryTest() {
    this.testStarted.set(false);
    this.testCompleted.set(false);
    this.userAnswers.set({});
    this.audioProgress.set(0);
  }
}
