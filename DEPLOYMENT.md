# Deployment Guide

## Quick Start

### Local Development

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open http://localhost:3000

### Deploy to Vercel (Recommended)

#### Option 1: Vercel CLI
```bash
npm install -g vercel
vercel
```

#### Option 2: Vercel Dashboard
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure everything
6. Click "Deploy"

### Deploy to Other Platforms

#### Netlify
1. Build command: `npm run build`
2. Publish directory: `.next`
3. Framework: Next.js

#### Railway/Render
1. Start command: `npm start`
2. Build command: `npm run build`
3. Port: 3000

## Custom Domain Setup

After deploying to Vercel:

1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain (e.g., `biancastarling.com`)
4. Update your DNS records as instructed by Vercel
5. SSL certificates will be automatically provisioned

## Environment Variables

This portfolio doesn't require any environment variables. It's a static site that can be deployed anywhere.

## Build Optimization

The project is already optimized for production with:
- ✅ Static HTML export compatible
- ✅ Optimized images and assets
- ✅ Tree-shaken JavaScript bundles
- ✅ CSS optimization via Tailwind CSS v4

## Troubleshooting

### Build fails with "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Port already in use
```bash
# Kill process on port 3000 (macOS/Linux)
lsof -ti:3000 | xargs kill -9

# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## Performance

Expected performance metrics:
- Lighthouse Score: 95+
- First Contentful Paint: <1.5s
- Time to Interactive: <3s
- Total Bundle Size: ~150KB

## Support

For issues or questions, contact: bibstarling@gmail.com
