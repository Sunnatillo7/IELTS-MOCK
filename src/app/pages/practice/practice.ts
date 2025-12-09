import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-practice',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-gray-50 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-12">
          <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Practice IELTS Skills</h1>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose a skill to practice. Focus on your weak areas or work through all sections systematically.
          </p>
        </div>

        <!-- Skills Grid -->
        <div class="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <!-- Reading -->
          <a routerLink="/practice/reading" class="group block">
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden card-hover border border-gray-100">
              <div class="bg-gradient-to-br from-blue-500 to-blue-600 p-6">
                <div class="flex items-center justify-between">
                  <div class="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                    <svg class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <svg class="w-6 h-6 text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              <div class="p-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Reading</h3>
                <p class="text-gray-500 mb-4">Practice with academic passages and various question types including multiple choice, true/false/not given, and gap filling.</p>
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-4 text-sm">
                    <span class="text-blue-600 font-medium">3 Passages</span>
                    <span class="text-gray-400">|</span>
                    <span class="text-gray-500">20 min each</span>
                  </div>
                </div>
              </div>
            </div>
          </a>

          <!-- Listening -->
          <a routerLink="/practice/listening" class="group block">
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden card-hover border border-gray-100">
              <div class="bg-gradient-to-br from-green-500 to-green-600 p-6">
                <div class="flex items-center justify-between">
                  <div class="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                    <svg class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                  </div>
                  <svg class="w-6 h-6 text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              <div class="p-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Listening</h3>
                <p class="text-gray-500 mb-4">Listen to conversations and lectures with text-to-speech technology. Answer questions as you listen to develop your skills.</p>
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-4 text-sm">
                    <span class="text-green-600 font-medium">3 Sections</span>
                    <span class="text-gray-400">|</span>
                    <span class="text-gray-500">Various lengths</span>
                  </div>
                </div>
              </div>
            </div>
          </a>

          <!-- Writing -->
          <a routerLink="/practice/writing" class="group block">
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden card-hover border border-gray-100">
              <div class="bg-gradient-to-br from-purple-500 to-purple-600 p-6">
                <div class="flex items-center justify-between">
                  <div class="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                    <svg class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </div>
                  <svg class="w-6 h-6 text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              <div class="p-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Writing</h3>
                <p class="text-gray-500 mb-4">Practice Task 1 (graphs, charts, letters) and Task 2 (essays). Get sample answers and writing tips for improvement.</p>
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-4 text-sm">
                    <span class="text-purple-600 font-medium">10 Tasks</span>
                    <span class="text-gray-400">|</span>
                    <span class="text-gray-500">20-40 min each</span>
                  </div>
                </div>
              </div>
            </div>
          </a>

          <!-- Speaking -->
          <a routerLink="/practice/speaking" class="group block">
            <div class="bg-white rounded-2xl shadow-lg overflow-hidden card-hover border border-gray-100">
              <div class="bg-gradient-to-br from-orange-500 to-orange-600 p-6">
                <div class="flex items-center justify-between">
                  <div class="w-16 h-16 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                    <svg class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <svg class="w-6 h-6 text-white/70 group-hover:text-white group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
              <div class="p-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Speaking</h3>
                <p class="text-gray-500 mb-4">Practice all three parts of the speaking test with sample topics, cue cards, and model answers to guide your preparation.</p>
                <div class="flex items-center justify-between">
                  <div class="flex items-center space-x-4 text-sm">
                    <span class="text-orange-600 font-medium">9 Topics</span>
                    <span class="text-gray-400">|</span>
                    <span class="text-gray-500">Parts 1, 2 & 3</span>
                  </div>
                </div>
              </div>
            </div>
          </a>
        </div>

        <!-- Tips Section -->
        <div class="mt-16 bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
          <h2 class="text-2xl font-bold text-gray-900 mb-6 text-center">Practice Tips</h2>
          <div class="grid md:grid-cols-2 gap-6">
            <div class="flex items-start space-x-4">
              <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span class="text-blue-600 font-bold">1</span>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900 mb-1">Practice Regularly</h3>
                <p class="text-gray-500 text-sm">Consistent daily practice is more effective than occasional long sessions.</p>
              </div>
            </div>
            <div class="flex items-start space-x-4">
              <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span class="text-green-600 font-bold">2</span>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900 mb-1">Time Yourself</h3>
                <p class="text-gray-500 text-sm">Always practice under timed conditions to build speed and accuracy.</p>
              </div>
            </div>
            <div class="flex items-start space-x-4">
              <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span class="text-purple-600 font-bold">3</span>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900 mb-1">Review Mistakes</h3>
                <p class="text-gray-500 text-sm">Always review your answers and understand why you made errors.</p>
              </div>
            </div>
            <div class="flex items-start space-x-4">
              <div class="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span class="text-orange-600 font-bold">4</span>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900 mb-1">Focus on Weaknesses</h3>
                <p class="text-gray-500 text-sm">Spend more time on skills where you score lower.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class PracticeComponent {}
