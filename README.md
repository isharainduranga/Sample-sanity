# README.md

# Sample Sanity - Next.js 14 + Sanity CMS

A modern, scalable Next.js application with Sanity CMS integration featuring dynamic article cards and detail pages.

## Features

- **Next.js 14 App Router** - Latest Next.js with Server Components
- **Sanity CMS** - Headless CMS for content management
- **Tailwind CSS** - Modern utility-first CSS framework
- **TypeScript** - Full type safety
- **SEO Optimized** - Dynamic metadata generation
- **Responsive Design** - Mobile-first approach
- **Dynamic Routing** - `/articles` and `/articles/[slug]`

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp env.example .env.local
   ```
   Fill in your Sanity project details in `.env.local`

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Set up Sanity Studio:**
   ```bash
   npx sanity init
   ```
   Use the same project ID and dataset from your `.env.local`

## Project Structure

```
├── app/
│   ├── articles/
│   │   ├── page.tsx              # Article listing page
│   │   └── [slug]/
│   │       ├── page.tsx          # Dynamic article detail page
│   │       └── loading.tsx       # Loading state
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   └── ArticleCard.tsx           # Reusable article card component
├── lib/
│   └── sanity.ts                 # Sanity client and queries
├── sanity/
│   ├── schemas/
│   │   ├── article.ts            # Article schema
│   │   └── index.ts              # Schema exports
│   └── config.ts                 # Sanity configuration
├── types/
│   └── article.ts                # TypeScript type definitions
└── package.json
```

## Key Components

### ArticleCard Component
- Matches the design from your screenshot
- Image on top with hover effects
- Bold title and truncated description
- Rounded corners and soft shadows
- Clickable to navigate to article detail

### Dynamic Article Detail Page
- Hero featured image
- Title, subtitle, and metadata
- Rich content rendering (Portable Text)
- SEO metadata generation
- Loading states

### Sanity Schema
- Article document type
- Image fields with alt text
- Portable Text for rich content
- Slug generation from title

## Environment Variables

Required environment variables in `.env.local`:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

## Deployment

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel:**
   ```bash
   npx vercel
   ```

3. **Set environment variables** in your deployment platform

## Content Management

1. Access Sanity Studio at `/studio` (if configured)
2. Create articles with:
   - Title and slug
   - Featured image with alt text
   - Excerpt (2 lines max)
   - Rich content body
3. Content updates automatically reflect on the frontend

## SEO Features

- Dynamic `generateMetadata()` for each article
- Open Graph and Twitter Card support
- Structured data ready
- Optimized images with Next.js Image component

## Styling

- Tailwind CSS with custom configuration
- Line-clamp plugin for text truncation
- Responsive grid layouts
- Hover effects and transitions
- Consistent spacing and typography

## Next Steps

1. Add more content types (categories, authors, etc.)
2. Implement search functionality
3. Add pagination for article listing
4. Set up Sanity Studio for content management
5. Add analytics and performance monitoring
