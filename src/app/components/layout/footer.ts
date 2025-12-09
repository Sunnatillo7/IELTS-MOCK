import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-gray-900 text-gray-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <!-- Brand -->
          <div class="col-span-1 md:col-span-2">
            <div class="flex items-center space-x-2 mb-4">
              <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                <span class="text-white font-bold text-xl">I</span>
              </div>
              <span class="text-xl font-bold text-white">IELTS<span class="text-blue-400">Mock</span></span>
            </div>
            <p class="text-gray-400 max-w-md">
              Prepare for your IELTS exam with our comprehensive practice platform.
              Master all four skills with realistic tests and helpful resources.
            </p>
          </div>

          <!-- Quick Links -->
          <div>
            <h3 class="text-white font-semibold mb-4">Practice</h3>
            <ul class="space-y-2">
              <li>
                <a routerLink="/practice/reading" class="hover:text-blue-400 transition-colors">Reading</a>
              </li>
              <li>
                <a routerLink="/practice/listening" class="hover:text-blue-400 transition-colors">Listening</a>
              </li>
              <li>
                <a routerLink="/practice/writing" class="hover:text-blue-400 transition-colors">Writing</a>
              </li>
              <li>
                <a routerLink="/practice/speaking" class="hover:text-blue-400 transition-colors">Speaking</a>
              </li>
            </ul>
          </div>

          <!-- Resources -->
          <div>
            <h3 class="text-white font-semibold mb-4">Resources</h3>
            <ul class="space-y-2">
              <li>
                <a routerLink="/mock-exam" class="hover:text-blue-400 transition-colors">Full Mock Exam</a>
              </li>
              <li>
                <a routerLink="/helpers" class="hover:text-blue-400 transition-colors">Study Helpers</a>
              </li>
              <li>
                <a routerLink="/helpers" class="hover:text-blue-400 transition-colors">Grammar Guide</a>
              </li>
              <li>
                <a routerLink="/helpers" class="hover:text-blue-400 transition-colors">Vocabulary</a>
              </li>
            </ul>
          </div>
        </div>

        <div class="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p class="text-gray-500 text-sm">
            &copy; 2024 IELTSMock. Free IELTS preparation platform.
          </p>
          <div class="flex space-x-6 mt-4 md:mt-0">
            <span class="text-gray-500 text-sm">Made for IELTS candidates worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
