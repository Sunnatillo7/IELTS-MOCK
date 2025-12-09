import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="bg-white shadow-lg sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <!-- Logo -->
          <div class="flex items-center">
            <a routerLink="/" class="flex items-center space-x-2">
              <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span class="text-white font-bold text-xl">I</span>
              </div>
              <span class="text-xl font-bold text-gray-800">IELTS<span class="text-blue-600">Mock</span></span>
            </a>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-1">
            <a routerLink="/" routerLinkActive="bg-blue-50 text-blue-600" [routerLinkActiveOptions]="{exact: true}"
               class="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium transition-colors">
              Home
            </a>
            <a routerLink="/practice" routerLinkActive="bg-blue-50 text-blue-600"
               class="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium transition-colors">
              Practice
            </a>
            <a routerLink="/mock-exam" routerLinkActive="bg-blue-50 text-blue-600"
               class="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium transition-colors">
              Mock Exam
            </a>
            <a routerLink="/helpers" routerLinkActive="bg-blue-50 text-blue-600"
               class="px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium transition-colors">
              Helpers
            </a>
          </div>

          <!-- Mobile menu button -->
          <div class="md:hidden flex items-center">
            <button (click)="toggleMobileMenu()"
                    class="p-2 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 focus:outline-none">
              <svg *ngIf="!isMobileMenuOpen" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg *ngIf="isMobileMenuOpen" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile menu -->
      <div *ngIf="isMobileMenuOpen" class="md:hidden animate-slide-in">
        <div class="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
          <a routerLink="/" (click)="closeMobileMenu()" routerLinkActive="bg-blue-50 text-blue-600" [routerLinkActiveOptions]="{exact: true}"
             class="block px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium">
            Home
          </a>
          <a routerLink="/practice" (click)="closeMobileMenu()" routerLinkActive="bg-blue-50 text-blue-600"
             class="block px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium">
            Practice
          </a>
          <a routerLink="/mock-exam" (click)="closeMobileMenu()" routerLinkActive="bg-blue-50 text-blue-600"
             class="block px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium">
            Mock Exam
          </a>
          <a routerLink="/helpers" (click)="closeMobileMenu()" routerLinkActive="bg-blue-50 text-blue-600"
             class="block px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-50 hover:text-gray-900 font-medium">
            Helpers
          </a>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  isMobileMenuOpen = false;

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }
}
