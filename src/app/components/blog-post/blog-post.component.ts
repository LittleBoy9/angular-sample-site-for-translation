import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { BlogService } from '../../services/blog.service';
import { BlogPost } from '../../models/blog';

@Component({
  selector: 'app-blog-post',
  standalone: true,
  imports: [RouterLink, DatePipe],
  template: `
    @if (post) {
      <!-- Hero Image -->
      <div class="relative w-full h-72 md:h-120 overflow-hidden">
        <img
          [src]="post.imageUrl"
          [alt]="post.title"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div>
        <div class="absolute bottom-0 left-0 right-0 p-6 md:p-12 max-w-4xl mx-auto">
          <span class="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-sm font-medium mb-4">
            {{ post.category }}
          </span>
          <h1 class="text-2xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            {{ post.title }}
          </h1>
        </div>
      </div>

      <!-- Article Body -->
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <!-- Back Button -->
        <a
          routerLink="/"
          class="inline-flex items-center space-x-2 text-indigo-600 font-medium mb-10 hover:text-indigo-800 transition-colors duration-200 group"
        >
          <svg class="w-5 h-5 transform group-hover:-translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          <span>Back to all articles</span>
        </a>

        <!-- Meta -->
        <div class="flex flex-wrap items-center gap-4 mb-8 text-sm text-gray-500">
          <span>{{ post.publishedAt | date:'MMMM d, yyyy' }}</span>
          <span class="text-gray-300">•</span>
          <span>{{ post.readTime }}</span>
        </div>

        <!-- Excerpt -->
        <p class="text-lg md:text-xl text-gray-600 leading-relaxed mb-10 font-medium border-l-4 border-indigo-500 pl-5">
          {{ post.excerpt }}
        </p>

        <!-- Content Paragraphs -->
        <div class="prose prose-lg max-w-none">
          @for (paragraph of paragraphs; track $index) {
            <p class="text-gray-700 leading-relaxed mb-6 text-base md:text-lg">
              {{ paragraph }}
            </p>
          }
        </div>

        <!-- Author Card -->
        <div class="mt-14 pt-10 border-t border-gray-100">
          <div class="flex items-center space-x-5 bg-gray-50 rounded-2xl p-6">
            <img
              [src]="post.author.avatar"
              [alt]="post.author.name"
              class="w-16 h-16 rounded-full object-cover ring-4 ring-white shadow-md shrink-0"
            />
            <div>
              <p class="font-bold text-gray-900 text-lg">{{ post.author.name }}</p>
              <p class="text-gray-500 text-sm mt-1">{{ post.author.bio }}</p>
            </div>
          </div>
        </div>

        <!-- Back to Blog -->
        <div class="mt-10 text-center">
          <a
            routerLink="/"
            class="inline-flex items-center space-x-2 bg-linear-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-full font-medium hover:shadow-xl hover:shadow-indigo-500/30 transform hover:-translate-y-1 transition-all duration-300"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            <span>Back to Blog</span>
          </a>
        </div>
      </div>
    } @else {
      <div class="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <p class="text-6xl mb-6">😕</p>
        <h2 class="text-2xl font-bold text-gray-900 mb-3">Article not found</h2>
        <p class="text-gray-500 mb-8">This article does not exist or may have been moved.</p>
        <a routerLink="/" class="inline-flex items-center space-x-2 bg-indigo-600 text-white px-6 py-3 rounded-full font-medium hover:bg-indigo-700 transition-colors">
          <span>Go back home</span>
        </a>
      </div>
    }
  `,
  styles: [`
    :host {
      display: block;
    }
  `],
})
export class BlogPostComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private blogService = inject(BlogService);

  post: BlogPost | undefined;
  paragraphs: string[] = [];

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.post = this.blogService.getPostById(id);
    if (this.post?.content) {
      this.paragraphs = this.post.content
        .split('\n\n')
        .map(p => p.trim())
        .filter(p => p.length > 0);
    }
  }
}
