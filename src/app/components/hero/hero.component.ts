import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogService } from '../../services/blog.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="relative pt-20 md:pt-24 pb-12 md:pb-20 overflow-hidden">
      <!-- Background Decorations -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div class="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div class="absolute top-20 right-10 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div class="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="text-center mb-12 md:mb-16">
          <span class="inline-block px-4 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium mb-4">
            ✨ Welcome to BlogSpace
          </span>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Discover Stories That
            <span class="bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"> Inspire</span>
          </h1>
          <p class="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Explore thoughtfully crafted articles on technology, design, development, and more.
          </p>
        </div>

        <!-- Featured Post -->
        @if (featuredPost()) {
          <div class="relative group cursor-pointer" [routerLink]="['/blog', featuredPost()!.id]">
            <div class="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <!-- Image -->
              <div class="relative overflow-hidden rounded-2xl md:rounded-3xl shadow-2xl">
                <div class="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent z-10"></div>
                <img 
                  [src]="featuredPost()!.imageUrl" 
                  [alt]="featuredPost()!.title"
                  class="w-full h-64 md:h-96 object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div class="absolute top-4 left-4 z-20">
                  <span class="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 rounded-full text-sm font-medium">
                    🔥 Featured
                  </span>
                </div>
              </div>

              <!-- Content -->
              <div class="space-y-6">
                <div class="flex items-center space-x-4">
                  <span class="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                    {{ featuredPost()?.category }}
                  </span>
                  <span class="text-gray-500 text-sm">{{ featuredPost()?.readTime }}</span>
                </div>

                <h2 class="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-300">
                  {{ featuredPost()?.title }}
                </h2>

                <p class="text-gray-600 text-base md:text-lg leading-relaxed">
                  {{ featuredPost()?.excerpt }}
                </p>

                <!-- Author -->
                <div class="flex items-center space-x-4 pt-4">
                  <img
                    [src]="featuredPost()!.author.avatar"
                    [alt]="featuredPost()!.author.name"
                    class="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-lg"
                  />
                  <div>
                    <p class="font-semibold text-gray-900">{{ featuredPost()!.author.name }}</p>
                    <p class="text-sm text-gray-500">{{ featuredPost()!.author.bio }}</p>
                  </div>
                </div>

                <!-- Read More Button -->
                <button
                  [routerLink]="['/blog', featuredPost()!.id]"
                  class="inline-flex items-center space-x-2 bg-linear-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-full font-medium hover:shadow-xl hover:shadow-indigo-500/30 transform hover:-translate-y-1 transition-all duration-300"
                >
                  <span>Read Article</span>
                  <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
    .animate-blob {
      animation: blob 7s infinite;
    }
    .animation-delay-2000 {
      animation-delay: 2s;
    }
    .animation-delay-4000 {
      animation-delay: 4s;
    }
    @keyframes blob {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33% { transform: translate(30px, -50px) scale(1.1); }
      66% { transform: translate(-20px, 20px) scale(0.9); }
    }
  `],
})
export class HeroComponent {
  private blogService = inject(BlogService);
  featuredPost = this.blogService.getFeaturedPost.bind(this.blogService);
}
