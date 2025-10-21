# Sanity Studio README

## Sanity Studio Setup

This is the Sanity Studio configuration for managing content for your Next.js application.

### Quick Start

1. **Navigate to the studio directory:**
   ```bash
   cd studio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp env.example .env.local
   ```
   Fill in your Sanity project details in `.env.local`

4. **Run the studio:**
   ```bash
   npm run dev
   ```

5. **Access the studio:**
   Open [http://localhost:3333](http://localhost:3333) in your browser

### Environment Variables

Required environment variables in `studio/.env.local`:

```env
SANITY_STUDIO_PROJECT_ID=your_project_id
SANITY_STUDIO_DATASET=production
```

### Content Management

1. **Create Articles:**
   - Click "Articles" in the sidebar
   - Click "Create" to add a new article
   - Fill in the required fields:
     - Title (will auto-generate slug)
     - Featured Image (with alt text)
     - Excerpt (2 lines max for card display)
     - Body content (rich text with images)

2. **Article Fields:**
   - **Title**: Main article title
   - **Slug**: URL-friendly version (auto-generated from title)
   - **Featured Image**: Hero image with alt text for accessibility
   - **Excerpt**: Short description (truncated to 2 lines on cards)
   - **Body**: Rich content with headings, paragraphs, images, quotes
   - **Published At**: Publication date (auto-set to current time)

### Studio Features

- **Structure Tool**: Custom sidebar organization
- **Vision Tool**: GROQ query testing
- **Rich Text Editor**: Full-featured content editing
- **Image Management**: Hotspot cropping and alt text
- **Slug Generation**: Automatic URL-friendly slugs
- **Preview**: Live preview of content

### Deployment

1. **Build the studio:**
   ```bash
   npm run build
   ```

2. **Deploy to Sanity:**
   ```bash
   npm run deploy
   ```

3. **Access deployed studio:**
   Your studio will be available at `https://your-project-id.sanity.studio`

### Integration with Next.js App

The studio manages content that automatically appears in your Next.js application:

- Articles created in the studio appear on `/articles`
- Individual articles are accessible at `/articles/[slug]`
- Content updates are reflected immediately on the frontend
- Images are optimized and served through Sanity's CDN

### Troubleshooting

- **Studio won't start**: Check your environment variables
- **Can't see articles**: Ensure you're using the same project ID in both studio and Next.js app
- **Images not loading**: Verify your Sanity project has proper CORS settings
- **Build errors**: Make sure all dependencies are installed with `npm install`
