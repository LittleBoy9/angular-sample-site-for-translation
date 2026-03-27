import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { BlogPostComponent } from './components/blog-post/blog-post.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'blog/:id', component: BlogPostComponent },
  { path: '**', redirectTo: '' },
];
