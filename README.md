# Zentrify

**Find Your Center. Live with Intention.**

Zentrify is a holistic digital wellness ecosystem that helps you reclaim focus, reduce digital overwhelm, and build daily rituals that actually stick. This repository contains the marketing website for Zentrify.com.

## Tech Stack

- **React 18** with Vite
- **Tailwind CSS** for styling
- **React Router v6** for routing
- **React Hook Form** for form handling
- **Framer Motion** for subtle animations
- **Lucide React** for icons
- **Google Fonts** (Playfair Display + Inter)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Folder Structure

```
src/
├── components/
│   ├── layout/          # Navbar, Footer
│   └── ui/              # Reusable UI components (Button, Card, Badge, etc.)
├── pages/               # Route-level page components
├── data/                # Static data (blog posts)
├── hooks/               # Custom React hooks
├── App.jsx              # Root component with routing
├── main.jsx             # Entry point
└── index.css            # Tailwind directives and global styles
```

## Brand Colors

Update brand colors in `tailwind.config.js`:

| Token     | Hex       | Usage             |
| --------- | --------- | ----------------- |
| sage      | `#4A6741` | Primary actions   |
| sand      | `#D4B896` | Secondary/warm    |
| gold      | `#C9A84C` | Accents/badges    |
| cream     | `#F9F6F1` | Backgrounds       |
| charcoal  | `#2C2C2C` | Dark text         |
| warmgray  | `#6B6B6B` | Light text        |

## Adding Blog Posts

Add new entries to `src/data/blogPosts.js`. Each post requires:

```js
{
  id: 7,                          // Unique numeric ID
  slug: "your-post-slug",        // URL-safe slug
  title: "Post Title",
  excerpt: "Short description...",
  category: "Mindfulness",       // Must match a filter category
  date: "2026-02-01",
  readTime: "5 min read",
  author: "Author Name",
  featured: false,                // Set true for hero placement
  content: [                      // Article body sections
    { heading: "Section Title", text: "Paragraph text..." },
  ]
}
```

## Deployment (Vercel)

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel auto-detects Vite — no configuration needed
4. Click **Deploy**

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## License

Private. All rights reserved.
