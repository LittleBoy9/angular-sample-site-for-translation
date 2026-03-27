import { Injectable } from '@angular/core';
import { BlogPost, Category } from '../models/blog';

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  private posts: BlogPost[] = [
    {
      id: 1,
      title: 'The Future of Web Development: What to Expect in 2026',
      excerpt:
        'Explore the cutting-edge technologies and trends shaping the future of web development, from AI-powered tools to edge computing.',
      content:
        `AI-assisted development has fundamentally changed how we write code. Tools like GitHub Copilot and Cursor are no longer novelties — they are essential productivity multipliers. Developers who embrace these AI pair programmers are shipping features 40–60% faster, spending more time on architecture and less on boilerplate. The shift is not just about speed; it is about raising the floor of code quality across every team.

Edge computing is revolutionizing performance. By deploying code to hundreds of globally distributed nodes, frameworks like Vercel Edge Functions and Cloudflare Workers deliver sub-50ms response times worldwide. The traditional single-origin server model is giving way to distributed computing that places logic closest to the user, dramatically reducing latency and improving the experience for global audiences.

WebAssembly (WASM) is finally fulfilling its potential. Rust, Go, and C++ can now run at near-native speed inside the browser, enabling video editors, 3D rendering engines, and machine-learning inference to execute entirely client-side. Meanwhile, server components in frameworks like Next.js and Angular are blurring the boundary between client and server rendering — you choose at the component level where code executes.

The web platform itself is accelerating. View Transitions API, CSS Nesting, Container Queries, and the Popover API are landing in all major browsers, reducing the need for JavaScript for many interactions. The next generation of web apps will be faster, more capable, and increasingly AI-native. Developers who understand these foundations today will be the architects of tomorrow's web.`,
      author: {
        name: 'Sarah Chen',
        avatar: 'https://i.pravatar.cc/100?img=47',
        bio: 'Senior Tech Writer & Developer Advocate',
      },
      publishedAt: '2026-03-25',
      readTime: '8 min read',
      category: 'Technology',
      imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&h=500&fit=crop',
      featured: true,
    },
    {
      id: 2,
      title: 'Mastering Tailwind CSS: Advanced Techniques',
      excerpt:
        'Learn advanced Tailwind CSS patterns and techniques to build stunning, responsive designs faster than ever before.',
      content:
        `Tailwind CSS has transcended its "utility-first" label to become a comprehensive design-system toolkit. While beginners use it to avoid writing CSS, experts leverage its configuration system to build consistent, scalable design systems across large teams. The key insight is that every class is a design decision made explicit, making reviews and onboarding significantly easier.

One of the most powerful advanced techniques is extracting component styles with the @apply directive. Rather than scattering fifteen utility classes on every button in your codebase, extract them into a semantic .btn-primary class in your CSS layer. You retain the atomic benefits while keeping your templates readable. This becomes invaluable in design systems with hundreds of components.

Custom plugins are where Tailwind truly shines for advanced users. You can extend it with your own utility patterns, variants, and components — mapping your design tokens for colors, spacing, and typography directly into utility classes. Changes to your brand kit propagate everywhere automatically, eliminating entire categories of design-consistency bugs.

The JIT compiler's support for arbitrary values like w-[137px] or bg-[#1a2b3c] eliminates the need for custom CSS in most edge cases. Combine this with built-in dark mode, responsive prefixes, and state variants, and you have a complete styling solution that scales from rapid prototype to production-grade application without ever leaving your HTML.`,
      author: {
        name: 'Alex Rivera',
        avatar: 'https://i.pravatar.cc/100?img=11',
        bio: 'Frontend Architect & UI Designer',
      },
      publishedAt: '2026-03-24',
      readTime: '6 min read',
      category: 'Design',
      imageUrl: 'https://picsum.photos/seed/tailwindcss/800/500',
      featured: false,
    },
    {
      id: 3,
      title: 'Building Scalable Angular Applications',
      excerpt:
        'Best practices and architectural patterns for building large-scale Angular applications that stand the test of time.',
      content:
        `Scalable Angular applications start with a clear module and folder strategy before you write a single line of business logic. The most battle-tested approach is feature-based organization: each feature owns its components, services, routes, and state. This enforces boundaries at the file-system level, making it impossible to accidentally couple features that should be independent.

Lazy loading is non-negotiable at scale. Every feature route should load its component chunk only when navigated to, keeping your initial bundle under 150 KB. Pair this with Angular's built-in preloading strategies (or a custom one) to speculatively load likely-next routes in the background, giving users the feel of instant navigation without the upfront cost.

State management deserves careful thought. For most applications, Angular signals combined with well-designed services are sufficient. Introduce NgRx only when you genuinely need time-travel debugging, complex cross-feature state synchronization, or a strict unidirectional data flow across a large team. Premature state-management frameworks add ceremony with no benefit.

Performance profiling should be part of your regular development cycle, not an afterthought. Use Angular DevTools to inspect change detection runs, track component render times, and spot unnecessary re-renders. OnPush change detection strategy on presentational components alone can reduce change detection cycles by 80% in data-heavy dashboards. Build performance culture early and it compounds.`,
      author: {
        name: 'Michael Park',
        avatar: 'https://i.pravatar.cc/100?img=15',
        bio: 'Lead Angular Developer at TechCorp',
      },
      publishedAt: '2026-03-23',
      readTime: '10 min read',
      category: 'Development',
      imageUrl: 'https://picsum.photos/seed/angularapp/800/500',
      featured: false,
    },
    {
      id: 4,
      title: 'The Art of Minimalist Design',
      excerpt:
        'Discover how less becomes more in minimalist design. Learn principles that create impactful, clean user experiences.',
      content:
        `Minimalism in design is not about removing things arbitrarily — it is about removing everything that does not serve the user's goal. Every element on a screen competes for attention. When you remove friction, decoration, and noise, the elements that remain carry more weight, more meaning, and more impact. This is why minimalist interfaces often feel premium even without expensive visuals.

White space is an active design tool, not empty space wasted. Generous padding and margins create breathing room that guides the eye, establishes hierarchy, and signals quality. Study the layouts of Apple, Linear, and Stripe — their interfaces feel calm and confident because white space is treated as intentional, not accidental.

Typography does the heavy lifting in minimalist design. When you strip away decorative elements, type becomes your primary visual tool. Choose one typeface family with enough weight variations to establish clear hierarchy — a bold display size for headings, a regular weight for body, and a light or medium for meta information. Consistent type scales (using ratios like 1.25 or 1.5) create harmony across the entire interface.

Color restraint amplifies impact. Choose a neutral base palette — whites, grays, off-whites — and reserve your accent color for exactly one purpose: the primary call to action. When everything is colorful, nothing stands out. When one element is colored, it commands instant attention. This discipline is the single biggest lever for improving visual hierarchy in cluttered interfaces.`,
      author: {
        name: 'Emma Wilson',
        avatar: 'https://i.pravatar.cc/100?img=32',
        bio: 'Creative Director & Minimalist',
      },
      publishedAt: '2026-03-22',
      readTime: '5 min read',
      category: 'Design',
      imageUrl: 'https://picsum.photos/seed/minimalistdesign/800/500',
      featured: false,
    },
    {
      id: 5,
      title: 'JavaScript Performance Optimization Guide',
      excerpt:
        'Comprehensive guide to optimizing JavaScript performance. Learn profiling, memory management, and rendering techniques.',
      content:
        `Performance optimization begins with measurement, not assumption. Open Chrome DevTools Performance tab, record a realistic user interaction, and look at the flame chart. Most developers are surprised to find the bottleneck is rarely where they guessed. Profile first, optimize second — every time. Premature optimization based on intuition wastes engineering time and often makes code harder to maintain without measurable benefit.

Memory management is the invisible performance killer. JavaScript's garbage collector is excellent, but it cannot help if you are creating thousands of short-lived objects in hot code paths — think array spreads inside render loops or new anonymous functions in event handlers. Use the Chrome Memory profiler to take heap snapshots before and after interactions. A steadily growing heap indicates a leak; find and fix it before it crashes long-running sessions.

Rendering performance in the browser is dominated by layout thrashing. Reading a layout property (like offsetHeight) immediately after a DOM write forces the browser to flush its pending style calculations synchronously. Batch all your DOM reads together, then all your writes, to let the browser optimize the recalculation cycle. Libraries like FastDOM formalize this pattern, and modern frameworks mostly handle it for you — but knowing why matters.

Bundle size directly impacts load performance, especially on mobile networks. Use a bundle analyzer (Webpack Bundle Analyzer or Vite's built-in visualizer) to find large dependencies you did not know you were shipping. Common culprits are full lodash imports (use lodash-es with tree shaking), moment.js (replace with date-fns), and unoptimized images imported as data URLs. Getting your initial JS payload under 200 KB compressed is achievable for most applications and yields dramatic real-world improvements.`,
      author: {
        name: 'David Kim',
        avatar: 'https://i.pravatar.cc/100?img=53',
        bio: 'Performance Engineer',
      },
      publishedAt: '2026-03-21',
      readTime: '12 min read',
      category: 'Development',
      imageUrl: 'https://picsum.photos/seed/jsperformance/800/500',
      featured: false,
    },
    {
      id: 6,
      title: 'Remote Work: Building a Productive Home Office',
      excerpt:
        'Tips and tricks for creating a productive, comfortable home office setup that boosts your remote work efficiency.',
      content:
        `The single biggest upgrade to remote work productivity is separating your workspace from your living space — even in a small apartment. It does not require a dedicated room; a corner, a specific desk, even a particular chair signals to your brain that you are in "work mode." Conversely, leaving that space signals that work is done. This physical boundary is one of the most effective ways to prevent the always-on blurring that burns remote workers out.

Lighting matters far more than most people realize. Natural light from a window positioned to the side (not behind or in front of your monitor) reduces eye strain and improves alertness. For video calls, a ring light or an LED panel in front of you dramatically improves how you look on camera — which in turn improves how others perceive your engagement and professionalism during remote meetings.

Ergonomics is a long-term investment with compounding returns. A monitor at eye level, a keyboard that keeps wrists neutral, and a chair that supports your lower back prevent the repetitive-strain injuries that sideline developers for weeks. You do not need expensive brand-name equipment — a $30 monitor stand, a $15 wrist rest, and a lumbar cushion for your existing chair make a meaningful difference.

Connectivity and audio are your professional reputation. A wired Ethernet connection eliminates the inconsistency of Wi-Fi during critical video calls. A decent USB microphone or a headset with noise cancellation means colleagues can focus on what you are saying rather than struggling to hear you through fan noise and room echo. Clear audio creates an impression of competence and consideration that cameras alone cannot provide.`,
      author: {
        name: 'Lisa Thompson',
        avatar: 'https://i.pravatar.cc/100?img=25',
        bio: 'Remote Work Consultant',
      },
      publishedAt: '2026-03-20',
      readTime: '7 min read',
      category: 'Lifestyle',
      imageUrl: 'https://picsum.photos/seed/remotework/800/500',
      featured: false,
    },
    {
      id: 7,
      title: 'Understanding TypeScript Generics',
      excerpt:
        'Deep dive into TypeScript generics. Learn how to write flexible, reusable code with type safety.',
      content:
        `Generics are TypeScript's mechanism for writing code that works with multiple types while preserving type safety. The basic syntax — a type parameter in angle brackets like <T> — declares a placeholder that the caller fills in at usage time. This lets you write a single sort function that works correctly with arrays of numbers, strings, or custom objects, with TypeScript verifying at each call site that the types are consistent.

Constraints unlock generics' real power. Using extends, you tell TypeScript that your type parameter must satisfy certain conditions: function getProperty<T, K extends keyof T>(obj: T, key: K) guarantees at compile time that the key you pass actually exists on the object. Without this constraint, you would either need a separate function for every type or an unsafe any cast. Constraints let you be flexible and strict simultaneously.

Generic interfaces and classes model entire data structures with type safety. A Repository<T> interface that declares findById(id: number): T and save(entity: T): void gives you a single contract that works for UserRepository, ProductRepository, and any future entity — with TypeScript catching shape mismatches at compile time rather than at runtime in production.

Conditional types and inferred generics are for advanced use cases where the output type depends on the input type. ReturnType<T>, Awaited<T>, and Parameters<T> from TypeScript's standard library are all built on these features. Understanding them unlocks the ability to write utilities that correctly type-narrow through async boundaries, promise chains, and complex transformation pipelines — making your types as expressive and reliable as your runtime logic.`,
      author: {
        name: 'James Anderson',
        avatar: 'https://i.pravatar.cc/100?img=61',
        bio: 'TypeScript Enthusiast',
      },
      publishedAt: '2026-03-19',
      readTime: '9 min read',
      category: 'Development',
      imageUrl: 'https://picsum.photos/seed/typescriptgenerics/800/500',
      featured: false,
    },
    {
      id: 8,
      title: 'Color Theory for Developers',
      excerpt:
        'Essential color theory concepts every developer should know to create visually appealing applications.',
      content:
        `Color is the most immediate signal your interface sends. Before a user reads a word, they have already formed an emotional impression from your palette. Understanding color theory gives developers the vocabulary and tools to make intentional color decisions rather than defaulting to whatever looks "not too bad." The result is interfaces that feel designed rather than assembled.

The HSL color model (Hue, Saturation, Lightness) is uniquely practical for developers. Unlike hex codes or RGB, HSL values have semantic meaning you can reason about. Hue is the color family (0 = red, 120 = green, 240 = blue). Saturation controls intensity from gray to vivid. Lightness controls brightness from black to white. Building a palette by varying L while keeping H and S fixed gives you a perceptually consistent tonal range — this is exactly how Tailwind's color scales are generated.

Contrast is a functional requirement, not just aesthetics. The WCAG AA standard requires a 4.5:1 contrast ratio between text and background for normal text, and 3:1 for large text. Tools like the browser DevTools accessibility panel and contrast checkers flag violations instantly. Beyond accessibility compliance, high contrast simply makes text easier to read for everyone — especially on mobile screens in direct sunlight.

The 60-30-10 rule provides a reliable starting structure for any interface palette. 60% of your UI uses a neutral base (white, light gray, or dark for dark mode). 30% uses a secondary tone — slightly warmer or cooler than neutral. 10% uses your brand accent color, reserved exclusively for primary actions and key highlights. This distribution ensures visual interest without chaos, and gives your accent color the scarcity it needs to draw the eye reliably.`,
      author: {
        name: 'Sophie Martinez',
        avatar: 'https://i.pravatar.cc/100?img=44',
        bio: 'UX Designer & Color Expert',
      },
      publishedAt: '2026-03-18',
      readTime: '6 min read',
      category: 'Design',
      imageUrl: 'https://picsum.photos/seed/colortheoryux/800/500',
      featured: false,
    },
    {
      id: 9,
      title: 'Getting Started with Node.js and Express',
      excerpt:
        'A practical beginner-to-intermediate guide to building REST APIs with Node.js and Express, covering routing, middleware, and error handling.',
      content:
        `Node.js changed backend development by bringing JavaScript to the server, letting front-end developers apply familiar syntax to API development. At its core, Node.js runs on the V8 engine and uses a non-blocking, event-driven I/O model. This means a single Node process can handle thousands of concurrent connections without spawning a new thread for each request — making it exceptionally efficient for I/O-bound workloads like REST APIs, real-time services, and microservices.

Express.js is Node's most popular web framework precisely because of what it does not do — it imposes almost no structure, giving you a minimal, composable foundation. You define routes, attach middleware, and return responses. A hello-world Express server is five lines of code. This simplicity is a feature: you compose exactly the behavior you need without fighting a framework that has strong opinions about things you do not care about.

Middleware is Express's most important concept. Every request flows through a stack of middleware functions in order — each receiving the request and response objects and either transforming them, short-circuiting with a response, or calling next() to continue. Authentication checks, request logging, JSON body parsing, and CORS headers are all just middleware. Understanding this pipeline makes Express behavior completely predictable and easy to debug.

Error handling and input validation are where production APIs diverge from tutorials. Always validate and sanitize incoming request data at the boundary — libraries like zod or joi let you declare schemas and validate all at once, returning clear error messages for bad input. For unhandled errors, a catch-all error middleware at the bottom of your stack ensures no stack trace ever reaches the client. Structure your error responses consistently so front-end teams can handle them reliably without special-casing every endpoint.`,
      author: {
        name: 'Ryan Patel',
        avatar: 'https://i.pravatar.cc/100?img=68',
        bio: 'Backend Engineer & OSS Contributor',
      },
      publishedAt: '2026-03-17',
      readTime: '11 min read',
      category: 'Tutorial',
      imageUrl: 'https://picsum.photos/seed/nodejsexpress/800/500',
      featured: false,
    },
    {
      id: 10,
      title: 'CSS Grid: The Layout System You Should Be Using',
      excerpt:
        'Master CSS Grid layout to build complex, responsive page structures with clean, maintainable code and no hacky float tricks.',
      content:
        `CSS Grid is the first layout system in CSS designed explicitly for two-dimensional layouts — rows and columns at the same time. Before Grid, every complex layout required hacks: nested floats, positioning tricks, or flexbox workarounds that made HTML structure serve CSS rather than meaning. Grid inverts this: your HTML can be semantically correct, and Grid takes full control of placement.

The grid-template-columns and grid-template-rows properties define your layout's skeleton. The fr unit ("fraction") is Grid's superpower — 1fr 1fr 1fr creates three equal columns that fill available space and respond to the container width automatically. Combine it with named areas using grid-template-areas, and you can define an entire page layout in a few lines that reads as clearly as the layout itself: "header header" / "sidebar main" / "footer footer".

Grid's auto-placement algorithm handles dynamic content elegantly. When you have a variable number of items — a blog grid, a product listing, a photo gallery — grid-auto-rows and auto-fill or auto-fit with minmax() creates a fully responsive grid without a single media query. minmax(280px, 1fr) tells the browser: "Make each column at least 280 pixels but expand to fill space if there is room." Columns automatically reflow as the viewport narrows.

Grid and Flexbox are complements, not competitors. Use Grid for page and section-level two-dimensional layout. Use Flexbox for one-dimensional alignment within components — centering items in a nav, spacing badges in a row, aligning icon and label. The distinction is straightforward: if you are thinking in rows and columns simultaneously, reach for Grid. If you are arranging items along a single axis, Flexbox is simpler and more appropriate.`,
      author: {
        name: 'Priya Nair',
        avatar: 'https://i.pravatar.cc/100?img=38',
        bio: 'CSS Specialist & Frontend Engineer',
      },
      publishedAt: '2026-03-16',
      readTime: '8 min read',
      category: 'Tutorial',
      imageUrl: 'https://picsum.photos/seed/cssgridlayout/800/500',
      featured: false,
    },
  ];

  private categories: Category[] = [
    { id: 1, name: 'Technology', slug: 'technology', count: 12, color: 'bg-blue-500' },
    { id: 2, name: 'Design', slug: 'design', count: 8, color: 'bg-pink-500' },
    { id: 3, name: 'Development', slug: 'development', count: 15, color: 'bg-green-500' },
    { id: 4, name: 'Lifestyle', slug: 'lifestyle', count: 6, color: 'bg-purple-500' },
    { id: 5, name: 'Tutorial', slug: 'tutorial', count: 10, color: 'bg-orange-500' },
    { id: 6, name: 'News', slug: 'news', count: 4, color: 'bg-red-500' },
  ];

  getPosts(): BlogPost[] {
    return this.posts;
  }

  getFeaturedPost(): BlogPost | undefined {
    return this.posts.find((post) => post.featured);
  }

  getRecentPosts(limit: number = 9): BlogPost[] {
    return this.posts.filter((post) => !post.featured).slice(0, limit);
  }

  getPostById(id: number): BlogPost | undefined {
    return this.posts.find((post) => post.id === id);
  }

  getCategories(): Category[] {
    return this.categories;
  }

  getPostsByCategory(category: string): BlogPost[] {
    return this.posts.filter((post) => post.category.toLowerCase() === category.toLowerCase());
  }
}
