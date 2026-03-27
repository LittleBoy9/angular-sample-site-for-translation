import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  template: `
    <header class="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 md:h-20">
          <!-- Logo -->
          <a href="/" class="flex items-center space-x-2 group">
            <div class="w-10 h-10 bg-linear-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center transform group-hover:scale-105 transition-transform duration-200">
              <span class="text-white font-bold text-xl">B</span>
            </div>
            <span class="text-xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">BlogSpace</span>
          </a>

          <!-- Desktop Navigation -->
          <div class="hidden md:flex items-center space-x-8">
            <a href="#" class="text-gray-600 hover:text-indigo-600 font-medium transition-colors duration-200">Home</a>
            <a href="#categories" class="text-gray-600 hover:text-indigo-600 font-medium transition-colors duration-200">Categories</a>
            <a href="#blog" class="text-gray-600 hover:text-indigo-600 font-medium transition-colors duration-200">Articles</a>
            <a href="#about" class="text-gray-600 hover:text-indigo-600 font-medium transition-colors duration-200">About</a>
          </div>

          <!-- CTA Button -->
          <div class="hidden md:flex items-center space-x-4">
            <button class="text-gray-600 hover:text-indigo-600 font-medium transition-colors duration-200">
              Sign In
            </button>
            <button class="bg-linear-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-full font-medium hover:shadow-lg hover:shadow-indigo-500/30 transform hover:-translate-y-0.5 transition-all duration-200">
              Subscribe
            </button>
          </div>

          <!-- Mobile Menu Button -->
          <button 
            (click)="toggleMenu()"
            class="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              @if (!menuOpen()) {
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
              } @else {
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              }
            </svg>
          </button>
        </div>

        <!-- Mobile Menu -->
        @if (menuOpen()) {
          <div class="md:hidden py-4 border-t border-gray-100 animate-fade-in">
            <div class="flex flex-col space-y-4">
              <a href="#" class="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Home</a>
              <a href="#categories" class="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Categories</a>
              <a href="#blog" class="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Articles</a>
              <a href="#about" class="text-gray-600 hover:text-indigo-600 font-medium transition-colors">About</a>
              <div class="pt-4 border-t border-gray-100 flex flex-col space-y-3">
                <button class="text-gray-600 hover:text-indigo-600 font-medium transition-colors text-left">
                  Sign In
                </button>
                <button class="bg-linear-to-r from-indigo-600 to-purple-600 text-white px-6 py-2.5 rounded-full font-medium w-full">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        }
      </nav>
    </header>
  `,
  styles: [`
    :host {
      display: block;
    }
    .animate-fade-in {
      animation: fadeIn 0.2s ease-in-out;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `],
})
export class HeaderComponent {
  menuOpen = signal(false);

  toggleMenu() {
    this.menuOpen.update(v => !v);
  }
}
