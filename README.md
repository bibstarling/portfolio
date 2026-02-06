# Bianca Starling - Portfolio

Personal portfolio website showcasing experience, projects, and professional achievements.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Icons**: Lucide React

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

```bash
vercel
```

Or deploy to any static hosting platform:

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Portfolio homepage
│   └── globals.css      # Global styles
├── lib/
│   └── portfolio-data.ts # Portfolio content data
└── package.json
```

## Customization

Edit `lib/portfolio-data.ts` to update:
- Personal information
- Work experience
- Projects
- Skills
- Education
- Articles and talks

## License

© 2026 Bianca Starling. All rights reserved.
