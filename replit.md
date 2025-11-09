# Infinity SEO Analyzer

An AI-powered SEO analysis web application that provides comprehensive website audits using Gemini AI.

## Overview

**Infinity SEO Analyzer** analyzes website SEO performance by fetching HTML content and using Gemini AI to provide detailed insights including:
- SEO scores (0-100)
- Title and meta description reviews
- Heading structure analysis (H1, H2, H3)
- Image ALT text issues
- Internal and external link summaries
- Keyword suggestions
- Actionable recommendations

## Tech Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Express.js + Node.js
- **AI**: Gemini AI (gemini-2.5-flash model)
- **Styling**: Shadcn UI components + dark theme
- **Database**: PostgreSQL (Neon) with Drizzle ORM
- **Data Fetching**: TanStack Query (React Query)
- **Deployment**: Configured for Vercel serverless deployment

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SEOForm.tsx          # URL input form
│   │   │   ├── SEOReport.tsx        # Analysis results display
│   │   │   ├── Loader.tsx           # Loading animation
│   │   │   └── Footer.tsx           # App footer
│   │   ├── pages/
│   │   │   └── home.tsx             # Main page with state management
│   │   └── lib/
│   │       └── queryClient.ts        # API request utilities
├── server/
│   ├── lib/
│   │   ├── gemini.ts                # Gemini AI integration
│   │   └── fetchHTML.ts             # Website HTML fetching
│   ├── routes.ts                    # API endpoints
│   ├── storage.ts                   # Database storage implementation
│   └── db.ts                        # Drizzle database connection
├── api/
│   └── index.ts                     # Vercel serverless function entry
├── shared/
│   └── schema.ts                    # TypeScript types and Drizzle schemas
├── vercel.json                      # Vercel deployment configuration
└── DEPLOYMENT.md                    # Vercel deployment guide
```

## Features

### ✅ Implemented
- Dark theme UI with blue accent (#2563EB)
- URL input form with validation
- Real-time HTML fetching from any website
- AI-powered SEO analysis using Gemini
- Comprehensive SEO reporting:
  - Visual score display with circular progress indicator
  - Title and meta description reviews
  - Heading structure breakdown
  - Image ALT text analysis
  - Link summary
  - 5 actionable recommendations
  - 5 keyword suggestions
  - Executive summary
- Loading states and error handling
- Responsive design (mobile + desktop)
- PostgreSQL database storage for persistent analysis history
- Vercel deployment ready with serverless functions

### 🔧 API Endpoints

- `POST /api/analyze` - Analyze a website URL
  - Body: `{ url: string }`
  - Returns: SEO analysis results
- `GET /api/analyses?limit=10` - Get analysis history

## Environment Variables

Required secrets:
- `GEMINI_API_KEY` - Google Gemini AI API key
- `DATABASE_URL` - PostgreSQL connection string (required for database storage)
- `SESSION_SECRET` - Session encryption key (optional)

## Design Guidelines

The app follows a professional dark theme design:
- **Primary color**: Blue (#2563EB) - Used for CTAs and highlights
- **Typography**: Inter (UI/body), Space Grotesk (headers)
- **Score colors**: 
  - Green (70-100) - Excellent/Good
  - Yellow (40-69) - Needs Work
  - Red (0-39) - Poor
- **Layout**: Centered card-based design with max-width containers
- **Spacing**: Consistent use of Tailwind spacing units (4, 6, 8, 12, 16, 20, 24)

## How It Works

1. User enters a website URL in the input form
2. Frontend sends POST request to `/api/analyze`
3. Backend fetches the website's HTML using Axios
4. HTML is sent to Gemini AI with SEO analysis prompt
5. Gemini returns structured JSON with analysis results
6. Results are stored in PostgreSQL database
7. Frontend displays comprehensive SEO report

## Recent Changes

### 2025-01-09: Vercel Deployment Configuration
- ✅ Migrated from in-memory to PostgreSQL database storage
- ✅ Created Vercel serverless function entry point (api/index.ts)
- ✅ Added vercel.json configuration for deployment
- ✅ Created comprehensive deployment guide (DEPLOYMENT.md)
- ✅ Updated storage layer to use Drizzle ORM with Neon PostgreSQL

### Previous Changes
- ✅ Integrated Gemini AI for SEO analysis
- ✅ Created HTML fetching service with error handling
- ✅ Built dark-themed React UI with Shadcn components
- ✅ Implemented API routes for analysis
- ✅ Connected frontend to backend API

## User Preferences

- Dark theme by default
- Professional, data-driven aesthetic
- Minimal animations (subtle fade-ins only)
- Focus on clarity and actionable insights

## Deployment

The application is configured for deployment to Vercel. See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

### Quick Deploy to Vercel:
1. Push code to GitHub
2. Import project to Vercel
3. Set environment variables (DATABASE_URL, GEMINI_API_KEY)
4. Deploy

## Next Steps

- Test end-to-end SEO analysis flow with Gemini API key
- Add user dashboard to view analysis history
- Implement PDF export for reports
- Add competitor comparison features
- Set up monitoring and analytics
