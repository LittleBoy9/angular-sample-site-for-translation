import { Component, inject } from '@angular/core';
import { BlogService } from '../../services/blog.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [],
  template: `
    <section id="categories" class="py-16 md:py-24 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Section Header -->
        <div class="text-center mb-12 md:mb-16">
          <span class="inline-block px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-medium mb-4">
            🏷️ Browse Topics
          </span>
          <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Explore <span class="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">Categories</span>
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Find articles that match your interests and dive deeper into topics you love.
          </p>
        </div>

        <!-- Categories Grid -->
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          @for (category of categories(); track category.id) {
            <a 
              href="#"
              class="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 transform hover:-translate-y-2"
            >
              <!-- Background Color Accent -->
              <div class="absolute top-0 right-0 w-20 h-20 {{ category.color }} opacity-10 rounded-bl-full transform group-hover:scale-150 transition-transform duration-500"></div>
              
              <!-- Icon -->
              <div class="relative z-10 mb-4">
                <div class="w-12 h-12 {{ category.color }} rounded-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <span class="text-white text-xl">
                    @switch (category.slug) {
                      @case ('technology') { 💻 }
                      @case ('design') { 🎨 }
                      @case ('development') { ⚡ }
                      @case ('lifestyle') { 🌿 }
                      @case ('tutorial') { 📖 }
                      @case ('news') { 📰 }
                      @default { 📁 }
                    }
                  </span>
                </div>
              </div>

              <!-- Content -->
              <div class="relative z-10">
                <h3 class="text-lg font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors duration-300">
                  {{ category.name }}
                </h3>
                <p class="text-sm text-gray-500">
                  {{ category.count }} articles
                </p>
              </div>

              <!-- Arrow Icon -->
              <div class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                <svg class="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </a>
          }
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
export class CategoriesComponent {
  private blogService = inject(BlogService);
  categories = this.blogService.getCategories.bind(this.blogService);
}
