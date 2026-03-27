import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-newsletter',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="py-16 md:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative overflow-hidden rounded-3xl bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 p-8 md:p-16">
          <!-- Background Pattern -->
          <div class="absolute inset-0 opacity-10">
            <div class="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div class="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
            <div class="absolute top-1/2 left-1/2 w-32 h-32 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          </div>

          <div class="relative z-10 max-w-3xl mx-auto text-center">
            <!-- Icon -->
            <div class="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-6">
              <span class="text-3xl">📬</span>
            </div>

            <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Subscribe to Our Newsletter
            </h2>
            <p class="text-lg text-white/80 mb-8 max-w-xl mx-auto">
              Get the latest articles, tutorials, and insights delivered straight to your inbox. No spam, unsubscribe anytime.
            </p>

            <!-- Form -->
            <form (ngSubmit)="onSubmit()" class="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <div class="flex-1 relative">
                <input 
                  type="email" 
                  [(ngModel)]="email"
                  name="email"
                  placeholder="Enter your email"
                  class="w-full px-6 py-4 rounded-full bg-white/90 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/30 transition-all duration-300"
                  required
                />
              </div>
              <button 
                type="submit"
                class="px-8 py-4 bg-white text-indigo-600 rounded-full font-semibold hover:shadow-xl hover:shadow-white/20 transform hover:-translate-y-1 transition-all duration-300 whitespace-nowrap"
              >
                Subscribe Now
              </button>
            </form>

            <!-- Success Message -->
            @if (subscribed()) {
              <div class="mt-6 inline-flex items-center space-x-2 px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full text-white animate-fade-in">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Thanks for subscribing! 🎉</span>
              </div>
            }

            <!-- Privacy Note -->
            <p class="mt-6 text-sm text-white/60">
              🔒 We respect your privacy. Your information is safe with us.
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }
    .animate-fade-in {
      animation: fadeIn 0.3s ease-in-out;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `],
})
export class NewsletterComponent {
  email = '';
  subscribed = signal(false);

  onSubmit() {
    if (this.email) {
      this.subscribed.set(true);
      this.email = '';
      setTimeout(() => {
        this.subscribed.set(false);
      }, 5000);
    }
  }
}
