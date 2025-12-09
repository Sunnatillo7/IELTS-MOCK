import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  AUDIO_BOOKS,
  READING_MATERIALS,
  GRAMMAR_TOPICS,
  VOCABULARY_TOPICS,
  STUDY_TIPS,
  BAND_SCORE_DESCRIPTIONS,
  AudioBook,
  ReadingMaterial,
  GrammarTopic,
  VocabularyTopic
} from '../../data/helpers-data';

type TabType = 'audiobooks' | 'reading' | 'grammar' | 'vocabulary' | 'tips' | 'bands';

@Component({
  selector: 'app-helpers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <div class="bg-white shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 class="text-2xl md:text-3xl font-bold text-gray-900">Study Helpers</h1>
          <p class="text-gray-500 mt-2">Resources to boost your IELTS preparation</p>
        </div>
      </div>

      <!-- Tabs -->
      <div class="bg-white border-b sticky top-16 z-40">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex overflow-x-auto space-x-1 py-2 -mb-px">
            <button
              (click)="activeTab.set('audiobooks')"
              class="px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors"
              [ngClass]="activeTab() === 'audiobooks' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'">
              Audiobooks
            </button>
            <button
              (click)="activeTab.set('reading')"
              class="px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors"
              [ngClass]="activeTab() === 'reading' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'">
              Reading Materials
            </button>
            <button
              (click)="activeTab.set('grammar')"
              class="px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors"
              [ngClass]="activeTab() === 'grammar' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'">
              Grammar
            </button>
            <button
              (click)="activeTab.set('vocabulary')"
              class="px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors"
              [ngClass]="activeTab() === 'vocabulary' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'">
              Vocabulary
            </button>
            <button
              (click)="activeTab.set('tips')"
              class="px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors"
              [ngClass]="activeTab() === 'tips' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'">
              Study Tips
            </button>
            <button
              (click)="activeTab.set('bands')"
              class="px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors"
              [ngClass]="activeTab() === 'bands' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'">
              Band Scores
            </button>
          </div>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        @switch (activeTab()) {
          @case ('audiobooks') {
            <!-- Audiobooks -->
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (book of audioBooks; track book.id) {
                <div class="bg-white rounded-2xl shadow-lg overflow-hidden card-hover">
                  <div class="bg-gradient-to-br from-indigo-500 to-purple-600 p-6">
                    <div class="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                      <svg class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                      </svg>
                    </div>
                    <h3 class="text-xl font-bold text-white mb-1">{{ book.title }}</h3>
                    <p class="text-indigo-200 text-sm">{{ book.author }}</p>
                  </div>
                  <div class="p-6">
                    <p class="text-gray-600 text-sm mb-4">{{ book.description }}</p>
                    <div class="flex items-center justify-between mb-4">
                      <span class="text-sm text-gray-500">{{ book.duration }}</span>
                      <span class="px-2 py-1 rounded-full text-xs font-medium"
                            [ngClass]="{
                              'bg-green-100 text-green-800': book.level === 'beginner',
                              'bg-yellow-100 text-yellow-800': book.level === 'intermediate',
                              'bg-red-100 text-red-800': book.level === 'advanced'
                            }">
                        {{ book.level | titlecase }}
                      </span>
                    </div>
                    <button
                      (click)="playAudioBook(book)"
                      class="w-full py-2 rounded-lg font-medium transition-colors"
                      [ngClass]="currentAudioBook()?.id === book.id && isPlaying()
                        ? 'bg-red-100 text-red-700 hover:bg-red-200'
                        : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'">
                      {{ currentAudioBook()?.id === book.id && isPlaying() ? 'Stop' : 'Listen Now' }}
                    </button>
                  </div>
                </div>
              }
            </div>

            <!-- Current Playing -->
            @if (currentAudioBook()) {
              <div class="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-white rounded-2xl shadow-2xl p-4 border animate-fade-in z-50">
                <div class="flex items-center space-x-4">
                  <button
                    (click)="togglePlayPause()"
                    class="w-12 h-12 rounded-full flex items-center justify-center"
                    [ngClass]="isPlaying() ? 'bg-red-100' : 'bg-indigo-100'">
                    @if (isPlaying()) {
                      <svg class="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    } @else {
                      <svg class="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    }
                  </button>
                  <div class="flex-1 min-w-0">
                    <p class="font-medium text-gray-900 truncate">{{ currentAudioBook()!.title }}</p>
                    <p class="text-sm text-gray-500">{{ isPlaying() ? 'Playing...' : 'Paused' }}</p>
                  </div>
                  <button (click)="stopAudioBook()" class="p-2 text-gray-400 hover:text-gray-600">
                    <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            }
          }

          @case ('reading') {
            <!-- Reading Materials -->
            <div class="space-y-6">
              @for (material of readingMaterials; track material.id) {
                <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div class="p-6 border-b">
                    <div class="flex items-center justify-between mb-2">
                      <h3 class="text-xl font-bold text-gray-900">{{ material.title }}</h3>
                      <div class="flex items-center space-x-2">
                        <span class="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800">
                          {{ material.category }}
                        </span>
                        <span class="px-2 py-1 rounded-full text-xs font-medium"
                              [ngClass]="{
                                'bg-green-100 text-green-800': material.level === 'beginner',
                                'bg-yellow-100 text-yellow-800': material.level === 'intermediate',
                                'bg-red-100 text-red-800': material.level === 'advanced'
                              }">
                          {{ material.level | titlecase }}
                        </span>
                      </div>
                    </div>
                    <p class="text-sm text-gray-500">{{ material.wordCount }} words</p>
                  </div>
                  <div class="p-6">
                    <p class="text-gray-700 leading-relaxed"
                       [ngClass]="expandedMaterial() === material.id ? '' : 'line-clamp-4'">
                      {{ material.content }}
                    </p>
                    <button
                      (click)="toggleMaterial(material.id)"
                      class="mt-4 text-blue-600 font-medium hover:text-blue-700">
                      {{ expandedMaterial() === material.id ? 'Show Less' : 'Read More' }}
                    </button>
                  </div>
                  @if (expandedMaterial() === material.id) {
                    <div class="p-6 bg-gray-50 border-t">
                      <h4 class="font-bold text-gray-900 mb-4">Key Vocabulary</h4>
                      <div class="grid md:grid-cols-2 gap-4">
                        @for (vocab of material.vocabulary; track vocab.word) {
                          <div class="bg-white p-4 rounded-xl border">
                            <p class="font-semibold text-gray-900">{{ vocab.word }}
                              <span class="text-gray-400 font-normal text-sm">({{ vocab.partOfSpeech }})</span>
                            </p>
                            <p class="text-gray-600 text-sm">{{ vocab.definition }}</p>
                            <p class="text-gray-500 text-sm italic mt-1">"{{ vocab.example }}"</p>
                          </div>
                        }
                      </div>
                    </div>
                  }
                </div>
              }
            </div>
          }

          @case ('grammar') {
            <!-- Grammar Topics -->
            <div class="space-y-6">
              @for (topic of grammarTopics; track topic.id) {
                <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <button
                    (click)="toggleGrammar(topic.id)"
                    class="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div>
                      <h3 class="text-xl font-bold text-gray-900">{{ topic.title }}</h3>
                      <p class="text-gray-500 text-sm mt-1">{{ topic.description }}</p>
                    </div>
                    <svg class="w-6 h-6 text-gray-400 transition-transform"
                         [ngClass]="expandedGrammar() === topic.id ? 'rotate-180' : ''"
                         fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  @if (expandedGrammar() === topic.id) {
                    <div class="border-t animate-fade-in">
                      <div class="p-6">
                        <div class="prose prose-gray max-w-none mb-6">
                          <div class="whitespace-pre-line text-gray-700">{{ topic.explanation }}</div>
                        </div>

                        <h4 class="font-bold text-gray-900 mb-3">Examples</h4>
                        <ul class="space-y-2 mb-6">
                          @for (example of topic.examples; track example) {
                            <li class="flex items-start space-x-2">
                              <svg class="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                              </svg>
                              <span class="text-gray-700">{{ example }}</span>
                            </li>
                          }
                        </ul>

                        <h4 class="font-bold text-gray-900 mb-3">Practice Exercises</h4>
                        <div class="space-y-4">
                          @for (exercise of topic.exercises; track exercise.id; let i = $index) {
                            <div class="bg-gray-50 rounded-xl p-4">
                              <p class="font-medium text-gray-900 mb-3">{{ i + 1 }}. {{ exercise.question }}</p>
                              @if (exercise.options) {
                                <div class="grid grid-cols-2 gap-2 mb-3">
                                  @for (option of exercise.options; track option) {
                                    <button
                                      (click)="checkGrammarAnswer(topic.id, exercise.id, option)"
                                      class="p-2 rounded-lg border text-left transition-colors"
                                      [ngClass]="{
                                        'border-green-500 bg-green-50': grammarAnswers()[topic.id + '-' + exercise.id] === option && option === exercise.correctAnswer,
                                        'border-red-500 bg-red-50': grammarAnswers()[topic.id + '-' + exercise.id] === option && option !== exercise.correctAnswer,
                                        'border-gray-200 hover:border-blue-300': !grammarAnswers()[topic.id + '-' + exercise.id]
                                      }">
                                      {{ option }}
                                    </button>
                                  }
                                </div>
                              }
                              @if (grammarAnswers()[topic.id + '-' + exercise.id]) {
                                <p class="text-sm"
                                   [ngClass]="grammarAnswers()[topic.id + '-' + exercise.id] === exercise.correctAnswer ? 'text-green-600' : 'text-red-600'">
                                  {{ exercise.explanation }}
                                </p>
                              }
                            </div>
                          }
                        </div>
                      </div>
                    </div>
                  }
                </div>
              }
            </div>
          }

          @case ('vocabulary') {
            <!-- Vocabulary Topics -->
            <div class="grid md:grid-cols-2 gap-6">
              @for (topic of vocabularyTopics; track topic.id) {
                <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div class="bg-gradient-to-br from-emerald-500 to-teal-600 p-6">
                    <h3 class="text-xl font-bold text-white mb-1">{{ topic.topic }}</h3>
                    <p class="text-emerald-100 text-sm">{{ topic.description }}</p>
                    <p class="text-emerald-200 text-sm mt-2">{{ topic.words.length }} words</p>
                  </div>
                  <div class="p-6 max-h-96 overflow-y-auto">
                    <div class="space-y-4">
                      @for (word of topic.words; track word.word) {
                        <div class="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                          <div class="flex items-center justify-between mb-1">
                            <span class="font-semibold text-gray-900">{{ word.word }}</span>
                            <span class="text-xs text-gray-400">{{ word.partOfSpeech }}</span>
                          </div>
                          <p class="text-gray-600 text-sm">{{ word.definition }}</p>
                          <p class="text-gray-500 text-sm italic mt-1">"{{ word.example }}"</p>
                        </div>
                      }
                    </div>
                  </div>
                </div>
              }
            </div>
          }

          @case ('tips') {
            <!-- Study Tips -->
            <div class="grid md:grid-cols-2 gap-6">
              @for (category of studyTips; track category.category) {
                <div class="bg-white rounded-2xl shadow-lg p-6">
                  <h3 class="text-xl font-bold text-gray-900 mb-4">{{ category.category }}</h3>
                  <ul class="space-y-3">
                    @for (tip of category.tips; track tip; let i = $index) {
                      <li class="flex items-start space-x-3">
                        <span class="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 text-sm font-medium">
                          {{ i + 1 }}
                        </span>
                        <span class="text-gray-600">{{ tip }}</span>
                      </li>
                    }
                  </ul>
                </div>
              }
            </div>
          }

          @case ('bands') {
            <!-- Band Score Descriptions -->
            <div class="max-w-3xl mx-auto">
              <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div class="bg-gradient-to-br from-blue-600 to-indigo-600 p-6 text-white text-center">
                  <h2 class="text-2xl font-bold mb-2">IELTS Band Score Descriptors</h2>
                  <p class="text-blue-200">Understanding what each band score means</p>
                </div>
                <div class="divide-y">
                  @for (band of bandScores; track band.score) {
                    <div class="p-6 flex items-start space-x-6 hover:bg-gray-50 transition-colors">
                      <div class="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
                           [ngClass]="{
                             'bg-green-100 text-green-700': band.score >= 7,
                             'bg-yellow-100 text-yellow-700': band.score >= 5 && band.score < 7,
                             'bg-red-100 text-red-700': band.score < 5
                           }">
                        <span class="text-2xl font-bold">{{ band.score }}</span>
                      </div>
                      <div>
                        <h3 class="font-bold text-gray-900 mb-1">{{ band.label }}</h3>
                        <p class="text-gray-600">{{ band.description }}</p>
                      </div>
                    </div>
                  }
                </div>
              </div>
            </div>
          }
        }
      </div>
    </div>
  `
})
export class HelpersComponent {
  activeTab = signal<TabType>('audiobooks');
  expandedMaterial = signal<number | null>(null);
  expandedGrammar = signal<number | null>(null);
  grammarAnswers = signal<Record<string, string>>({});

  // Audio state
  currentAudioBook = signal<AudioBook | null>(null);
  isPlaying = signal(false);
  private speechSynthesis = window.speechSynthesis;
  private utterance: SpeechSynthesisUtterance | null = null;

  // Data
  audioBooks = AUDIO_BOOKS;
  readingMaterials = READING_MATERIALS;
  grammarTopics = GRAMMAR_TOPICS;
  vocabularyTopics = VOCABULARY_TOPICS;
  studyTips = STUDY_TIPS;
  bandScores = Object.entries(BAND_SCORE_DESCRIPTIONS)
    .map(([score, data]) => ({ score: parseInt(score), ...data }))
    .sort((a, b) => b.score - a.score);

  toggleMaterial(id: number) {
    this.expandedMaterial.update(current => current === id ? null : id);
  }

  toggleGrammar(id: number) {
    this.expandedGrammar.update(current => current === id ? null : id);
  }

  checkGrammarAnswer(topicId: number, exerciseId: number, answer: string) {
    const key = `${topicId}-${exerciseId}`;
    this.grammarAnswers.update(answers => ({ ...answers, [key]: answer }));
  }

  playAudioBook(book: AudioBook) {
    if (this.currentAudioBook()?.id === book.id) {
      if (this.isPlaying()) {
        this.stopAudioBook();
      } else {
        this.resumeAudio();
      }
      return;
    }

    this.stopAudioBook();
    this.currentAudioBook.set(book);

    this.utterance = new SpeechSynthesisUtterance(book.transcript);
    this.utterance.rate = 0.9;

    const voices = this.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang === 'en-GB') || voices.find(v => v.lang.startsWith('en'));
    if (voice) this.utterance.voice = voice;

    this.utterance.onstart = () => this.isPlaying.set(true);
    this.utterance.onend = () => {
      this.isPlaying.set(false);
      this.currentAudioBook.set(null);
    };

    this.speechSynthesis.speak(this.utterance);
  }

  togglePlayPause() {
    if (this.isPlaying()) {
      this.speechSynthesis.pause();
      this.isPlaying.set(false);
    } else {
      this.resumeAudio();
    }
  }

  resumeAudio() {
    if (this.speechSynthesis.paused) {
      this.speechSynthesis.resume();
      this.isPlaying.set(true);
    }
  }

  stopAudioBook() {
    this.speechSynthesis.cancel();
    this.isPlaying.set(false);
    this.currentAudioBook.set(null);
    this.utterance = null;
  }
}
