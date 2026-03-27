import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlogService } from '../../services/blog.service';

@Component({
  selector: 'app-blog-grid',
  standalone: true,
  imports: [DatePipe, RouterLink],
  template: `
    <section id="blog" class="py-16 md:py-24 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="text-center mb-12 md:mb-16">
          <span class="inline-block px-4 py-1.5 bg-purple-50 text-purple-700 rounded-full text-sm font-medium mb-4">
            📚 Latest Articles
          </span>
          <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Fresh From The <span class="bg-linear-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Blog</span>
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with our latest articles, tutorials, and insights from the tech world.
          </p>
        </div>

        <!-- Blog Grid -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          @for (post of recentPosts(); track post.id) {
            <article
              class="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2"
              [routerLink]="['/blog', post.id]"
            >
              <!-- Image -->
              <div class="relative overflow-hidden h-48 md:h-56">
                <div class="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                <img 
                  [src]="post.imageUrl" 
                  [alt]="post.title"
                  class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div class="absolute top-4 left-4 z-20">
                  <span class="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 rounded-full text-xs font-medium">
                    {{ post.category }}
                  </span>
                </div>
              </div>

              <!-- Content -->
              <div class="p-6">
                <div class="flex items-center space-x-3 mb-4">
                  <span class="text-gray-400 text-sm">{{ post.publishedAt | date:'MMM d, yyyy' }}</span>
                  <span class="text-gray-300">•</span>
                  <span class="text-gray-500 text-sm">{{ post.readTime }}</span>
                </div>

                <h3 class="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-indigo-600 transition-colors duration-300">
                  {{ post.title }}
                </h3>

                <p class="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed">
                  {{ post.excerpt }}
                </p>

                <!-- Author & Read More -->
                <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div class="flex items-center space-x-3">
                    <img 
                      [src]="post.author.avatar" 
                      [alt]="post.author.name"
                      class="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100"
                    />
                    <span class="text-sm font-medium text-gray-700">{{ post.author.name }}</span>
                  </div>
                  <div class="flex items-center space-x-1 text-indigo-600 font-medium text-sm group-hover:translate-x-2 transition-transform duration-300">
                    <span>Read</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </article>
          }
        </div>

        <!-- View All Button -->
        <div class="text-center mt-12 md:mt-16">
          <button class="inline-flex items-center space-x-2 bg-white border-2 border-gray-200 text-gray-700 px-8 py-3 rounded-full font-medium hover:border-indigo-600 hover:text-indigo-600 transition-all duration-300">
            <span>View All Articles</span>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
  `],
})
export class BlogGridComponent {
  private blogService = inject(BlogService);
  recentPosts = this.blogService.getRecentPosts.bind(this.blogService);
}
