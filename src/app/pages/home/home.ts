import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <!-- Hero Section -->
      <section class="relative overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div class="grid lg:grid-cols-2 gap-12 items-center">
            <div class="animate-fade-in">
              <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 mb-6">
                Free IELTS Preparation Platform
              </span>
              <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Master Your
                <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                  IELTS Exam
                </span>
              </h1>
              <p class="text-lg text-gray-600 mb-8 max-w-lg">
                Practice all four IELTS skills with our comprehensive preparation platform.
                Take full mock exams, track your progress, and achieve your target band score.
              </p>
              <div class="flex flex-col sm:flex-row gap-4">
                <a routerLink="/practice"
                   class="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                  Start Practicing
                  <svg class="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a routerLink="/mock-exam"
                   class="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-gray-700 font-semibold shadow-md hover:shadow-lg border border-gray-200 hover:border-gray-300 transition-all">
                  Take Mock Exam
                </a>
              </div>
            </div>
            <div class="hidden lg:block">
              <div class="relative">
                <div class="absolute -top-4 -left-4 w-72 h-72 bg-blue-200 rounded-full opacity-20 blur-3xl"></div>
                <div class="absolute -bottom-4 -right-4 w-72 h-72 bg-indigo-200 rounded-full opacity-20 blur-3xl"></div>
                <div class="relative grid grid-cols-2 gap-4">
                  <div class="space-y-4">
                    <div class="bg-white p-6 rounded-2xl shadow-lg card-hover">
                      <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
                        <svg class="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      </div>
                      <h3 class="font-bold text-gray-800">Reading</h3>
                      <p class="text-sm text-gray-500">3 Passages</p>
                    </div>
                    <div class="bg-white p-6 rounded-2xl shadow-lg card-hover">
                      <div class="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3">
                        <svg class="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                        </svg>
                      </div>
                      <h3 class="font-bold text-gray-800">Listening</h3>
                      <p class="text-sm text-gray-500">3 Sections</p>
                    </div>
                  </div>
                  <div class="space-y-4 mt-8">
                    <div class="bg-white p-6 rounded-2xl shadow-lg card-hover">
                      <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
                        <svg class="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </div>
                      <h3 class="font-bold text-gray-800">Writing</h3>
                      <p class="text-sm text-gray-500">10 Tasks</p>
                    </div>
                    <div class="bg-white p-6 rounded-2xl shadow-lg card-hover">
                      <div class="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-3">
                        <svg class="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </div>
                      <h3 class="font-bold text-gray-800">Speaking</h3>
                      <p class="text-sm text-gray-500">9 Topics</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Three Ways to Prepare</h2>
            <p class="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose how you want to practice and improve your IELTS skills
            </p>
          </div>

          <div class="grid md:grid-cols-3 gap-8">
            <!-- Practice Skills -->
            <div class="group relative bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
              <div class="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full opacity-50 -mr-10 -mt-10 blur-2xl group-hover:opacity-70 transition-opacity"></div>
              <div class="relative">
                <div class="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <svg class="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-3">Practice Skills</h3>
                <p class="text-gray-600 mb-6">
                  Focus on individual skills at your own pace. Practice reading, listening, writing, and speaking separately.
                </p>
                <a routerLink="/practice" class="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700">
                  Start Practice
                  <svg class="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>

            <!-- Mock Exam -->
            <div class="group relative bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
              <div class="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full opacity-50 -mr-10 -mt-10 blur-2xl group-hover:opacity-70 transition-opacity"></div>
              <div class="relative">
                <div class="w-14 h-14 bg-green-600 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <svg class="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-3">Full Mock Exam</h3>
                <p class="text-gray-600 mb-6">
                  Simulate the real IELTS experience with timed tests. Complete all sections in exam conditions.
                </p>
                <a routerLink="/mock-exam" class="inline-flex items-center text-green-600 font-semibold hover:text-green-700">
                  Take Exam
                  <svg class="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>

            <!-- Helpers -->
            <div class="group relative bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
              <div class="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-full opacity-50 -mr-10 -mt-10 blur-2xl group-hover:opacity-70 transition-opacity"></div>
              <div class="relative">
                <div class="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <svg class="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-3">Study Helpers</h3>
                <p class="text-gray-600 mb-6">
                  Access audiobooks, reading materials, grammar guides, and vocabulary lists to boost your skills.
                </p>
                <a routerLink="/helpers" class="inline-flex items-center text-purple-600 font-semibold hover:text-purple-700">
                  Explore Resources
                  <svg class="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div class="text-4xl md:text-5xl font-bold mb-2">4</div>
              <div class="text-blue-200">Skills to Master</div>
            </div>
            <div>
              <div class="text-4xl md:text-5xl font-bold mb-2">25+</div>
              <div class="text-blue-200">Practice Tests</div>
            </div>
            <div>
              <div class="text-4xl md:text-5xl font-bold mb-2">100+</div>
              <div class="text-blue-200">Questions</div>
            </div>
            <div>
              <div class="text-4xl md:text-5xl font-bold mb-2">Free</div>
              <div class="text-blue-200">Forever</div>
            </div>
          </div>
        </div>
      </section>

      <!-- IELTS Info Section -->
      <section class="py-20 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About IELTS</h2>
            <p class="text-lg text-gray-600 max-w-2xl mx-auto">
              Understanding the test structure is the first step to success
            </p>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div class="bg-white p-6 rounded-2xl shadow-md">
              <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 class="font-bold text-gray-900 mb-2">Reading</h3>
              <p class="text-sm text-gray-500 mb-3">60 minutes | 40 questions</p>
              <p class="text-gray-600 text-sm">Three long passages with tasks including multiple choice, matching, and fill-in-the-blank questions.</p>
            </div>

            <div class="bg-white p-6 rounded-2xl shadow-md">
              <div class="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <h3 class="font-bold text-gray-900 mb-2">Listening</h3>
              <p class="text-sm text-gray-500 mb-3">30 minutes | 40 questions</p>
              <p class="text-gray-600 text-sm">Four recordings including conversations and monologues with various question types.</p>
            </div>

            <div class="bg-white p-6 rounded-2xl shadow-md">
              <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <h3 class="font-bold text-gray-900 mb-2">Writing</h3>
              <p class="text-sm text-gray-500 mb-3">60 minutes | 2 tasks</p>
              <p class="text-gray-600 text-sm">Task 1: Describe visual information. Task 2: Write an essay on a given topic.</p>
            </div>

            <div class="bg-white p-6 rounded-2xl shadow-md">
              <div class="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                <svg class="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 class="font-bold text-gray-900 mb-2">Speaking</h3>
              <p class="text-sm text-gray-500 mb-3">11-14 minutes | 3 parts</p>
              <p class="text-gray-600 text-sm">Face-to-face interview covering personal topics, a prepared speech, and discussion questions.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="py-20 bg-white">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Ready to Start Preparing?</h2>
          <p class="text-lg text-gray-600 mb-8">
            Begin your IELTS journey today. Practice regularly and achieve your target band score.
          </p>
          <a routerLink="/practice"
             class="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all text-lg">
            Get Started Now
            <svg class="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  `
})
export class HomeComponent {}
