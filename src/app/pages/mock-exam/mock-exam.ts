import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TimerComponent } from '../../components/shared/timer';
import { ProgressBarComponent } from '../../components/shared/progress-bar';
import { READING_PASSAGES } from '../../data/reading-data';
import { LISTENING_SECTIONS } from '../../data/listening-data';
import { WRITING_TASKS } from '../../data/writing-data';
import { SPEAKING_TOPICS } from '../../data/speaking-data';

type ExamSection = 'intro' | 'listening' | 'reading' | 'writing' | 'speaking' | 'results';

@Component({
  selector: 'app-mock-exam',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TimerComponent, ProgressBarComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <div class="bg-white shadow-sm sticky top-16 z-40">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div class="flex items-center space-x-4">
              <a routerLink="/" class="text-gray-500 hover:text-gray-700">
                <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                </svg>
              </a>
              <div>
                <h1 class="text-xl font-bold text-gray-900">IELTS Mock Exam</h1>
                <p class="text-sm text-gray-500">{{ getSectionTitle() }}</p>
              </div>
            </div>
            @if (examStarted() && currentSection() !== 'intro' && currentSection() !== 'results') {
              <app-timer
                [minutes]="getSectionTime()"
                (timeUp)="onTimeUp()">
              </app-timer>
            }
          </div>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        @switch (currentSection()) {
          @case ('intro') {
            <!-- Exam Introduction -->
            <div class="max-w-3xl mx-auto">
              <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <div class="text-center mb-8">
                  <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                    <svg class="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h2 class="text-2xl font-bold text-gray-900 mb-2">Full IELTS Mock Exam</h2>
                  <p class="text-gray-500">Simulate the real IELTS experience with timed sections</p>
                </div>

                <div class="space-y-4 mb-8">
                  <div class="flex items-center p-4 bg-green-50 rounded-xl">
                    <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                      <svg class="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900">Listening</h3>
                      <p class="text-sm text-gray-500">30 minutes | 4 sections | 40 questions</p>
                    </div>
                  </div>

                  <div class="flex items-center p-4 bg-blue-50 rounded-xl">
                    <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                      <svg class="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900">Reading</h3>
                      <p class="text-sm text-gray-500">60 minutes | 3 passages | 40 questions</p>
                    </div>
                  </div>

                  <div class="flex items-center p-4 bg-purple-50 rounded-xl">
                    <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                      <svg class="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900">Writing</h3>
                      <p class="text-sm text-gray-500">60 minutes | 2 tasks</p>
                    </div>
                  </div>

                  <div class="flex items-center p-4 bg-orange-50 rounded-xl">
                    <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                      <svg class="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </div>
                    <div>
                      <h3 class="font-semibold text-gray-900">Speaking</h3>
                      <p class="text-sm text-gray-500">11-14 minutes | 3 parts</p>
                    </div>
                  </div>
                </div>

                <div class="p-4 bg-yellow-50 border border-yellow-200 rounded-xl mb-8">
                  <div class="flex items-start space-x-3">
                    <svg class="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <p class="text-sm text-yellow-800 font-medium">Important</p>
                      <p class="text-sm text-yellow-700 mt-1">
                        This is a simulated mock exam. Each section is timed. Once you start, try to complete each section without interruption for the best practice experience.
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  (click)="startExam()"
                  class="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                  Start Mock Exam
                </button>
              </div>
            </div>
          }

          @case ('listening') {
            <!-- Listening Section -->
            <div class="grid lg:grid-cols-3 gap-8">
              <!-- Audio Player & Info -->
              <div class="lg:col-span-1 space-y-6">
                <div class="bg-white rounded-2xl shadow-lg p-6">
                  <h3 class="font-bold text-gray-900 mb-4">Listening Section</h3>
                  <div class="flex items-center space-x-4 mb-6">
                    <button
                      (click)="toggleListeningAudio()"
                      class="w-14 h-14 rounded-full flex items-center justify-center transition-all"
                      [ngClass]="isListeningPlaying() ? 'bg-red-100 hover:bg-red-200' : 'bg-green-100 hover:bg-green-200'">
                      @if (isListeningPlaying()) {
                        <svg class="w-7 h-7 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      } @else {
                        <svg class="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      }
                    </button>
                    <div>
                      <p class="font-medium text-gray-800">{{ listeningData.title }}</p>
                      <p class="text-sm text-gray-500">{{ isListeningPlaying() ? 'Playing...' : 'Click to play' }}</p>
                    </div>
                  </div>
                  <app-progress-bar
                    [current]="listeningAnsweredCount()"
                    [total]="listeningData.questions.length"
                    label="Questions Answered"
                    color="green">
                  </app-progress-bar>
                </div>
              </div>

              <!-- Questions -->
              <div class="lg:col-span-2">
                <div class="bg-white rounded-2xl shadow-lg p-6 lg:p-8">
                  <div class="space-y-8">
                    @for (question of listeningData.questions; track question.id; let i = $index) {
                      <div class="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                        <p class="font-medium text-gray-900 mb-4">
                          <span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-green-100 text-green-600 text-sm font-bold mr-2">{{ i + 1 }}</span>
                          {{ question.question }}
                        </p>
                        @if (question.type === 'multiple-choice') {
                          <div class="space-y-2 ml-9">
                            @for (option of question.options; track option) {
                              <label class="flex items-center p-3 rounded-lg border cursor-pointer transition-all"
                                     [ngClass]="listeningAnswers()[question.id] === option
                                       ? 'border-green-500 bg-green-50'
                                       : 'border-gray-200 hover:border-green-300'">
                                <input type="radio" [name]="'l-' + question.id" [value]="option"
                                       (change)="setListeningAnswer(question.id, option)"
                                       [checked]="listeningAnswers()[question.id] === option" class="mr-3">
                                <span class="text-gray-700">{{ option }}</span>
                              </label>
                            }
                          </div>
                        } @else {
                          <div class="ml-9">
                            <input type="text" placeholder="Type your answer..."
                                   [value]="listeningAnswers()[question.id] || ''"
                                   (input)="setListeningAnswer(question.id, $any($event.target).value)"
                                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500">
                          </div>
                        }
                      </div>
                    }
                  </div>
                </div>
                <button (click)="nextSection()" class="mt-6 w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all">
                  Continue to Reading
                </button>
              </div>
            </div>
          }

          @case ('reading') {
            <!-- Reading Section -->
            <div class="grid lg:grid-cols-2 gap-8">
              <div class="bg-white rounded-2xl shadow-lg p-6 lg:p-8 max-h-[calc(100vh-200px)] overflow-y-auto">
                <h2 class="text-xl font-bold text-gray-900 mb-4">{{ readingData.title }}</h2>
                <p class="text-gray-700 leading-relaxed whitespace-pre-line">{{ readingData.passage }}</p>
              </div>
              <div class="space-y-6">
                <div class="bg-white rounded-2xl shadow-lg p-6">
                  <app-progress-bar
                    [current]="readingAnsweredCount()"
                    [total]="readingData.questions.length"
                    label="Questions Answered"
                    color="blue">
                  </app-progress-bar>
                </div>
                <div class="bg-white rounded-2xl shadow-lg p-6 lg:p-8 max-h-[calc(100vh-350px)] overflow-y-auto">
                  <div class="space-y-8">
                    @for (question of readingData.questions; track question.id; let i = $index) {
                      <div class="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
                        <p class="font-medium text-gray-900 mb-4">
                          <span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-600 text-sm font-bold mr-2">{{ i + 1 }}</span>
                          {{ question.question }}
                        </p>
                        @if (question.options) {
                          <div class="space-y-2 ml-9">
                            @for (option of question.options; track option) {
                              <label class="flex items-center p-3 rounded-lg border cursor-pointer transition-all"
                                     [ngClass]="readingAnswers()[question.id] === option
                                       ? 'border-blue-500 bg-blue-50'
                                       : 'border-gray-200 hover:border-blue-300'">
                                <input type="radio" [name]="'r-' + question.id" [value]="option"
                                       (change)="setReadingAnswer(question.id, option)"
                                       [checked]="readingAnswers()[question.id] === option" class="mr-3">
                                <span class="text-gray-700">{{ option }}</span>
                              </label>
                            }
                          </div>
                        } @else {
                          <div class="ml-9">
                            <input type="text" placeholder="Type your answer..."
                                   [value]="readingAnswers()[question.id] || ''"
                                   (input)="setReadingAnswer(question.id, $any($event.target).value)"
                                   class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                          </div>
                        }
                      </div>
                    }
                  </div>
                </div>
                <button (click)="nextSection()" class="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all">
                  Continue to Writing
                </button>
              </div>
            </div>
          }

          @case ('writing') {
            <!-- Writing Section -->
            <div class="grid lg:grid-cols-2 gap-8">
              <div class="space-y-6">
                <div class="bg-white rounded-2xl shadow-lg p-6 lg:p-8">
                  <div class="flex items-center space-x-2 mb-4">
                    <span class="px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-800">TASK 2</span>
                  </div>
                  <h2 class="text-xl font-bold text-gray-900 mb-4">{{ writingData.title }}</h2>
                  <p class="text-gray-700 whitespace-pre-line mb-6">{{ writingData.prompt }}</p>
                  <div class="text-sm text-gray-500">
                    <p>Word limit: {{ writingData.wordLimit.min }}-{{ writingData.wordLimit.max }} words</p>
                  </div>
                </div>
                <div class="bg-white rounded-2xl shadow-lg p-6">
                  <h3 class="font-bold text-gray-900 mb-4">Writing Tips</h3>
                  <ul class="space-y-2">
                    @for (tip of writingData.tips; track tip) {
                      <li class="flex items-start space-x-2 text-sm text-gray-600">
                        <svg class="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{{ tip }}</span>
                      </li>
                    }
                  </ul>
                </div>
              </div>
              <div class="space-y-6">
                <div class="bg-white rounded-2xl shadow-lg p-6">
                  <div class="flex items-center justify-between mb-4">
                    <h3 class="font-bold text-gray-900">Your Essay</h3>
                    <span class="text-sm" [ngClass]="writingWordCountClass()">{{ writingWordCount() }} words</span>
                  </div>
                  <textarea
                    [(ngModel)]="writingResponse"
                    placeholder="Write your essay here..."
                    (input)="updateWritingWordCount()"
                    class="w-full h-96 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none">
                  </textarea>
                </div>
                <button (click)="nextSection()" class="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all">
                  Continue to Speaking
                </button>
              </div>
            </div>
          }

          @case ('speaking') {
            <!-- Speaking Section -->
            <div class="max-w-3xl mx-auto space-y-6">
              <div class="bg-white rounded-2xl shadow-lg p-8">
                <div class="flex items-center justify-between mb-6">
                  <span class="px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800">
                    Part {{ speakingData.part }}
                  </span>
                  <span class="text-gray-500">Question {{ speakingQuestionIndex() + 1 }} of {{ speakingData.questions.length }}</span>
                </div>

                <h2 class="text-xl md:text-2xl font-bold text-gray-900 mb-8 whitespace-pre-line">
                  {{ speakingData.questions[speakingQuestionIndex()].question }}
                </h2>

                <div class="flex items-center justify-center mb-8">
                  @if (isSpeakingRecording()) {
                    <div class="flex items-center space-x-3 px-6 py-3 bg-red-100 rounded-full">
                      <div class="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
                      <span class="text-red-700 font-medium">Recording... Speak now!</span>
                    </div>
                  } @else {
                    <div class="flex items-center space-x-3 px-6 py-3 bg-gray-100 rounded-full">
                      <svg class="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                      <span class="text-gray-700 font-medium">Click Start to practice speaking</span>
                    </div>
                  }
                </div>

                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                  @if (!isSpeakingRecording()) {
                    <button (click)="startSpeakingRecording()"
                            class="px-8 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all">
                      Start Speaking
                    </button>
                  } @else {
                    <button (click)="stopSpeakingRecording()"
                            class="px-8 py-3 bg-red-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all">
                      Stop
                    </button>
                  }
                </div>
              </div>

              <div class="flex justify-between">
                <button
                  (click)="prevSpeakingQuestion()"
                  [disabled]="speakingQuestionIndex() === 0"
                  class="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  Previous
                </button>
                @if (speakingQuestionIndex() < speakingData.questions.length - 1) {
                  <button (click)="nextSpeakingQuestion()"
                          class="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all">
                    Next Question
                  </button>
                } @else {
                  <button (click)="finishExam()"
                          class="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all">
                    Finish Exam
                  </button>
                }
              </div>
            </div>
          }

          @case ('results') {
            <!-- Results -->
            <div class="max-w-4xl mx-auto">
              <div class="bg-white rounded-2xl shadow-lg p-8 mb-8">
                <div class="text-center mb-8">
                  <div class="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                    <svg class="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 class="text-3xl font-bold text-gray-900 mb-2">Exam Completed!</h2>
                  <p class="text-gray-500">Great job completing the full IELTS mock exam</p>
                </div>

                <!-- Scores Summary -->
                <div class="grid md:grid-cols-4 gap-4 mb-8">
                  <div class="bg-green-50 rounded-xl p-4 text-center">
                    <p class="text-sm text-green-600 font-medium mb-1">Listening</p>
                    <p class="text-2xl font-bold text-green-700">{{ listeningScore() }}/{{ listeningData.questions.length }}</p>
                  </div>
                  <div class="bg-blue-50 rounded-xl p-4 text-center">
                    <p class="text-sm text-blue-600 font-medium mb-1">Reading</p>
                    <p class="text-2xl font-bold text-blue-700">{{ readingScore() }}/{{ readingData.questions.length }}</p>
                  </div>
                  <div class="bg-purple-50 rounded-xl p-4 text-center">
                    <p class="text-sm text-purple-600 font-medium mb-1">Writing</p>
                    <p class="text-2xl font-bold text-purple-700">{{ writingWordCount() }} words</p>
                  </div>
                  <div class="bg-orange-50 rounded-xl p-4 text-center">
                    <p class="text-sm text-orange-600 font-medium mb-1">Speaking</p>
                    <p class="text-2xl font-bold text-orange-700">Completed</p>
                  </div>
                </div>

                <!-- Estimated Band -->
                <div class="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white text-center mb-8">
                  <p class="text-blue-200 mb-2">Estimated Band Score (Reading & Listening)</p>
                  <p class="text-5xl font-bold">{{ estimatedBand() }}</p>
                </div>

                <div class="flex flex-col sm:flex-row gap-4">
                  <button (click)="restartExam()" class="flex-1 py-3 bg-gray-100 text-gray-700 font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                    Take Another Exam
                  </button>
                  <a routerLink="/" class="flex-1 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl text-center hover:shadow-lg transition-all">
                    Back to Home
                  </a>
                </div>
              </div>
            </div>
          }
        }
      </div>
    </div>
  `
})
export class MockExamComponent {
  currentSection = signal<ExamSection>('intro');
  examStarted = signal(false);

  // Data
  listeningData = LISTENING_SECTIONS[0];
  readingData = READING_PASSAGES[1];
  writingData = WRITING_TASKS.find(t => t.type === 'task2')!;
  speakingData = SPEAKING_TOPICS.find(t => t.part === 2)!;

  // Answers
  listeningAnswers = signal<Record<number, string>>({});
  readingAnswers = signal<Record<number, string>>({});
  writingResponse = '';
  writingWordCount = signal(0);
  speakingQuestionIndex = signal(0);

  // Audio state
  isListeningPlaying = signal(false);
  isSpeakingRecording = signal(false);
  private speechSynthesis = window.speechSynthesis;
  private utterance: SpeechSynthesisUtterance | null = null;

  listeningAnsweredCount = computed(() => Object.keys(this.listeningAnswers()).length);
  readingAnsweredCount = computed(() => Object.keys(this.readingAnswers()).length);

  listeningScore = computed(() => {
    return this.listeningData.questions.filter(q => {
      const answer = this.listeningAnswers()[q.id];
      return answer?.toLowerCase().trim() === q.correctAnswer.toLowerCase().trim();
    }).length;
  });

  readingScore = computed(() => {
    return this.readingData.questions.filter(q => {
      const answer = this.readingAnswers()[q.id];
      return answer?.toLowerCase().trim() === q.correctAnswer.toLowerCase().trim();
    }).length;
  });

  estimatedBand = computed(() => {
    const totalCorrect = this.listeningScore() + this.readingScore();
    const totalQuestions = this.listeningData.questions.length + this.readingData.questions.length;
    const percentage = (totalCorrect / totalQuestions) * 100;

    if (percentage >= 90) return '8.0-9.0';
    if (percentage >= 80) return '7.0-7.5';
    if (percentage >= 70) return '6.0-6.5';
    if (percentage >= 60) return '5.5-6.0';
    if (percentage >= 50) return '5.0-5.5';
    if (percentage >= 40) return '4.5-5.0';
    return '4.0-4.5';
  });

  writingWordCountClass = computed(() => {
    const count = this.writingWordCount();
    if (count < this.writingData.wordLimit.min) return 'text-yellow-600';
    if (count > this.writingData.wordLimit.max) return 'text-red-600';
    return 'text-green-600';
  });

  getSectionTitle(): string {
    const titles: Record<ExamSection, string> = {
      intro: 'Introduction',
      listening: 'Listening Section',
      reading: 'Reading Section',
      writing: 'Writing Section',
      speaking: 'Speaking Section',
      results: 'Results'
    };
    return titles[this.currentSection()];
  }

  getSectionTime(): number {
    const times: Record<ExamSection, number> = {
      intro: 0,
      listening: 10,
      reading: 20,
      writing: 40,
      speaking: 15,
      results: 0
    };
    return times[this.currentSection()];
  }

  startExam() {
    this.examStarted.set(true);
    this.currentSection.set('listening');
  }

  onTimeUp() {
    this.nextSection();
  }

  nextSection() {
    this.stopListeningAudio();
    const order: ExamSection[] = ['listening', 'reading', 'writing', 'speaking', 'results'];
    const currentIndex = order.indexOf(this.currentSection());
    if (currentIndex < order.length - 1) {
      this.currentSection.set(order[currentIndex + 1]);
    }
  }

  // Listening
  setListeningAnswer(id: number, answer: string) {
    this.listeningAnswers.update(a => ({ ...a, [id]: answer }));
  }

  toggleListeningAudio() {
    if (this.isListeningPlaying()) {
      this.stopListeningAudio();
    } else {
      this.playListeningAudio();
    }
  }

  playListeningAudio() {
    this.utterance = new SpeechSynthesisUtterance(this.listeningData.transcript);
    this.utterance.rate = 0.9;
    const voices = this.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang === 'en-GB') || voices.find(v => v.lang.startsWith('en'));
    if (voice) this.utterance.voice = voice;

    this.utterance.onstart = () => this.isListeningPlaying.set(true);
    this.utterance.onend = () => this.isListeningPlaying.set(false);

    this.speechSynthesis.speak(this.utterance);
  }

  stopListeningAudio() {
    this.speechSynthesis.cancel();
    this.isListeningPlaying.set(false);
  }

  // Reading
  setReadingAnswer(id: number, answer: string) {
    this.readingAnswers.update(a => ({ ...a, [id]: answer }));
  }

  // Writing
  updateWritingWordCount() {
    const words = this.writingResponse.trim().split(/\s+/).filter(w => w.length > 0);
    this.writingWordCount.set(words.length);
  }

  // Speaking
  startSpeakingRecording() {
    this.isSpeakingRecording.set(true);
  }

  stopSpeakingRecording() {
    this.isSpeakingRecording.set(false);
  }

  prevSpeakingQuestion() {
    if (this.speakingQuestionIndex() > 0) {
      this.speakingQuestionIndex.update(i => i - 1);
    }
  }

  nextSpeakingQuestion() {
    if (this.speakingQuestionIndex() < this.speakingData.questions.length - 1) {
      this.speakingQuestionIndex.update(i => i + 1);
    }
  }

  finishExam() {
    this.currentSection.set('results');
  }

  restartExam() {
    this.currentSection.set('intro');
    this.examStarted.set(false);
    this.listeningAnswers.set({});
    this.readingAnswers.set({});
    this.writingResponse = '';
    this.writingWordCount.set(0);
    this.speakingQuestionIndex.set(0);
  }
}
