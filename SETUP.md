# Quick Setup Guide

## First Time Setup

### 1. Install Dependencies
```bash
npm install
```

This will install:
- `next` - Framework
- `react` & `react-dom` - UI library
- `typescript` - Type safety
- `tailwindcss` - Styling
- `lucide-react` - Icons

### 2. Start Development Server
```bash
npm run dev
```

Visit: http://localhost:3000

### 3. Customize Your Portfolio

Edit `lib/portfolio-data.ts` to update:

```typescript
export const portfolioData = {
  fullName: 'Your Name',
  title: 'Your Title',
  tagline: 'Your Tagline',
  email: 'your.email@gmail.com',
  // ... and more
};
```

### 4. Test Build
```bash
npm run build
npm start
```

### 5. Deploy to Vercel

#### Using Vercel CLI:
```bash
npm install -g vercel
vercel login
vercel
```

#### Using Vercel Dashboard:
1. Push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```

2. Go to https://vercel.com
3. Click "New Project"
4. Import your GitHub repo
5. Click "Deploy"

Done! ✨

## File Structure Overview

```
.
├── app/
│   ├── layout.tsx       # <-- HTML wrapper, metadata
│   ├── page.tsx         # <-- Your portfolio page
│   └── globals.css      # <-- Styles and theme
├── lib/
│   └── portfolio-data.ts # <-- EDIT THIS to customize content
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

## Common Customizations

### Change Theme Colors

Edit `app/globals.css`:

```css
:root {
  --accent: #3b82f6;  /* Change this to your brand color */
  --foreground: #1a1a2e;
  --background: #fefdfb;
  /* ... */
}
```

### Add Projects

Edit `lib/portfolio-data.ts`:

```typescript
projects: [
  {
    id: 'unique-id',
    title: 'Project Name',
    company: 'Company Name',
    cardTeaser: 'Short description',
    outcome: 'Key result or impact',
    tags: ['Tag1', 'Tag2'],
    details: [
      {
        heading: 'Section Title',
        paragraphs: ['Description...'],
        list: ['Point 1', 'Point 2']
      }
    ]
  },
  // Add more projects...
]
```

### Update Social Links

Edit `lib/portfolio-data.ts`:

```typescript
email: 'your.email@example.com',
linkedinUrl: 'https://linkedin.com/in/yourprofile',
```

## Troubleshooting

### "Cannot find module 'next'"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 is already in use
```bash
npm run dev -- -p 3001
```

### Build errors
```bash
npm run build
# Fix any TypeScript errors shown
```

## Next Steps

1. ✅ Customize content in `lib/portfolio-data.ts`
2. ✅ Test locally with `npm run dev`
3. ✅ Deploy to Vercel
4. ✅ Set up custom domain
5. ✅ Share your portfolio! 🎉

## Need Help?

- 📧 Email: bibstarling@gmail.com
- 📖 Docs: https://nextjs.org/docs
- 🚀 Vercel: https://vercel.com/docs
