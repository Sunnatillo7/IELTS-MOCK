import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'practice',
    loadComponent: () => import('./pages/practice/practice').then(m => m.PracticeComponent)
  },
  {
    path: 'practice/reading',
    loadComponent: () => import('./pages/practice/reading/reading').then(m => m.ReadingComponent)
  },
  {
    path: 'practice/listening',
    loadComponent: () => import('./pages/practice/listening/listening').then(m => m.ListeningComponent)
  },
  {
    path: 'practice/writing',
    loadComponent: () => import('./pages/practice/writing/writing').then(m => m.WritingComponent)
  },
  {
    path: 'practice/speaking',
    loadComponent: () => import('./pages/practice/speaking/speaking').then(m => m.SpeakingComponent)
  },
  {
    path: 'mock-exam',
    loadComponent: () => import('./pages/mock-exam/mock-exam').then(m => m.MockExamComponent)
  },
  {
    path: 'helpers',
    loadComponent: () => import('./pages/helpers/helpers').then(m => m.HelpersComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
