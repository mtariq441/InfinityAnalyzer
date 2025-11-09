# Deploying to Vercel

This guide will help you deploy your Infinity SEO Analyzer application to Vercel.

## Prerequisites

1. A Vercel account (sign up at [vercel.com](https://vercel.com))
2. Your code pushed to a Git repository (GitHub, GitLab, or Bitbucket)
3. A PostgreSQL database (you can use Neon, Supabase, or Vercel Postgres)
4. A Gemini API key from Google AI Studio

## Step 1: Prepare Your Database

### Option A: Use Neon (Recommended - Free Tier Available)

1. Go to [neon.tech](https://neon.tech) and sign up
2. Create a new project
3. Copy the connection string (it looks like: `postgresql://user:password@host/database`)
4. Save this connection string - you'll need it for Vercel environment variables

### Option B: Use Vercel Postgres

1. In your Vercel project dashboard, go to the "Storage" tab
2. Create a new Postgres database
3. Copy the `DATABASE_URL` from the environment variables

## Step 2: Get Your Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Get API Key" or "Create API Key"
3. Copy the API key - you'll need this for Vercel environment variables

## Step 3: Push Database Schema

Before deploying, make sure your database has the correct tables:

```bash
# Set your DATABASE_URL environment variable
export DATABASE_URL="your_postgresql_connection_string"

# Push the schema to your database
npm run db:push
```

## Step 4: Deploy to Vercel

### Method 1: Using Vercel Dashboard (Recommended for First-Time)

1. Go to [vercel.com](https://vercel.com) and log in
2. Click **"Add New"** → **"Project"**
3. Import your Git repository
4. Configure your project:
   - **Framework Preset**: Other (Vercel will auto-detect)
   - **Root Directory**: `.` (leave as root)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist/public` (auto-detected from vercel.json)

5. **Add Environment Variables** (Click "Environment Variables" section):
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `GEMINI_API_KEY`: Your Google Gemini API key
   - `NODE_ENV`: `production`

6. Click **"Deploy"**
7. Wait for the deployment to complete (usually 2-3 minutes)

### Method 2: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to preview
vercel

# During deployment, you'll be prompted to:
# - Link to existing project or create new one
# - Set up environment variables (if not already set)

# Deploy to production
vercel --prod
```

## Step 5: Set Environment Variables (If Not Done in Step 4)

If you used the CLI or need to add environment variables later:

1. Go to your project dashboard on Vercel
2. Click **"Settings"** → **"Environment Variables"**
3. Add the following variables:
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `GEMINI_API_KEY`: Your Google Gemini API key
   - `NODE_ENV`: `production`
4. Click **"Save"**
5. Redeploy your application for changes to take effect

## Step 6: Test Your Deployment

1. Once deployed, Vercel will give you a URL (e.g., `your-app.vercel.app`)
2. Visit the URL to see your application live
3. Test the SEO analyzer by entering a website URL
4. Check that the analysis works correctly

## Troubleshooting

### Error: "DATABASE_URL must be set"
- Make sure you've added the `DATABASE_URL` environment variable in Vercel
- Redeploy after adding environment variables

### Error: "PERMISSION_DENIED" or Gemini API errors
- Verify your `GEMINI_API_KEY` is correct
- Make sure the API key has the necessary permissions
- Check your Google Cloud billing is enabled

### Error: Database connection failed
- Verify your `DATABASE_URL` is correct
- Make sure your database allows connections from Vercel's IP addresses
- For Neon: Make sure you're using the pooled connection string

### Frontend shows but API doesn't work
- Check the Vercel function logs in the dashboard
- Make sure environment variables are set correctly
- Verify the build completed successfully

## Automatic Deployments

Once connected to Git:
- Every push to your main branch triggers a production deployment
- Pull requests get preview deployments automatically
- You can see deployment status in your Vercel dashboard

## Custom Domain (Optional)

1. In your Vercel project, go to **"Settings"** → **"Domains"**
2. Click **"Add"**
3. Enter your custom domain
4. Follow the DNS configuration instructions
5. Wait for DNS to propagate (can take up to 48 hours)

## Cost Considerations

- **Vercel**: Free tier includes:
  - 100GB bandwidth
  - Unlimited function invocations
  - Preview deployments
  
- **Neon**: Free tier includes:
  - 3GB storage
  - Unlimited queries
  - Perfect for this application

- **Gemini API**: Free tier includes:
  - 15 requests per minute
  - 1,500 requests per day
  - Should be sufficient for moderate usage

## Next Steps

After successful deployment:
1. Monitor your application usage in the Vercel dashboard
2. Set up custom domain if desired
3. Configure analytics (Vercel Analytics)
4. Set up monitoring and error tracking
5. Consider upgrading to paid tiers if you exceed free limits

## Support

- Vercel Documentation: https://vercel.com/docs
- Neon Documentation: https://neon.tech/docs
- Gemini API Documentation: https://ai.google.dev/docs

## Important Notes

- The application uses database storage (not in-memory), so data persists across deployments
- Vercel functions have a 10-second timeout on the free tier (60 seconds on Pro)
- Large websites may take time to analyze - consider implementing progress indicators
- Always test in preview deployments before promoting to production
