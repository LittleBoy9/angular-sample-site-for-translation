export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: Author;
  publishedAt: string;
  readTime: string;
  category: string;
  imageUrl: string;
  featured?: boolean;
}

export interface Author {
  name: string;
  avatar: string;
  bio: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  count: number;
  color: string;
}
