import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { CategoriesComponent } from '../categories/categories.component';
import { BlogGridComponent } from '../blog-grid/blog-grid.component';
import { NewsletterComponent } from '../newsletter/newsletter.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeroComponent, CategoriesComponent, BlogGridComponent, NewsletterComponent],
  template: `
    <app-hero />
    <app-categories />
    <app-blog-grid />
    <app-newsletter />
  `,
})
export class HomeComponent {}
