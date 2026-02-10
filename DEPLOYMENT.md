# Deployment Guide

Complete guide for deploying the Physical AI & Humanoid Robotics textbook to GitHub Pages.

## Prerequisites

1. GitHub account
2. Node.js 18+ installed
3. Python 3.9+ installed
4. API keys for:
   - OpenAI
   - Qdrant Cloud
   - Neon Postgres (optional)

## Step 1: Configure GitHub Repository

1. Create a new repository on GitHub
2. Update `docusaurus.config.js`:
   ```js
   url: 'https://YOUR_USERNAME.github.io',
   baseUrl: '/YOUR_REPO_NAME/',
   organizationName: 'YOUR_USERNAME',
   projectName: 'YOUR_REPO_NAME',
   ```

## Step 2: Set Up Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Fill in your API keys:
   ```
   OPENAI_API_KEY=sk-...
   QDRANT_URL=https://...
   QDRANT_API_KEY=...
   DATABASE_URL=postgresql://...
   ```

## Step 3: Index Book Content

1. Install Python dependencies:
   ```bash
   cd api
   pip install -r requirements.txt
   ```

2. Run the indexer:
   ```bash
   python indexer.py
   ```

This will:
- Create a Qdrant collection
- Process all markdown files in `docs/`
- Generate embeddings
- Index content for RAG

## Step 4: Test Locally

1. Start the backend:
   ```bash
   cd api
   python main.py
   ```

2. In another terminal, start the frontend:
   ```bash
   npm install
   npm start
   ```

3. Visit `http://localhost:3000` and test the chatbot

## Step 5: Deploy to GitHub Pages

1. Build the static site:
   ```bash
   npm run build
   ```

2. Deploy:
   ```bash
   GIT_USER=YOUR_USERNAME npm run deploy
   ```

Or use GitHub Actions (recommended):

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./build
```

## Step 6: Configure Backend Hosting

The RAG backend needs to be hosted separately. Options:

### Option A: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Deploy: `cd api && vercel`

### Option B: Railway
1. Create account at railway.app
2. Connect GitHub repo
3. Deploy from dashboard

### Option C: AWS Lambda
1. Package FastAPI as Lambda function
2. Use API Gateway for endpoints
3. Set environment variables in Lambda

## Step 7: Update Frontend API URL

Update `src/components/ChatbotWidget.js`:
```js
const response = await fetch('YOUR_BACKEND_URL/query', {
  // ...
});
```

## Verification

1. Visit your GitHub Pages URL
2. Test the chatbot with sample questions
3. Verify source citations appear
4. Test selected-text Q&A mode

## Troubleshooting

### Build fails
- Check Node.js version (18+)
- Clear cache: `npm run clear`
- Delete `node_modules` and reinstall

### Chatbot not responding
- Verify backend is running
- Check API keys in `.env`
- Check browser console for CORS errors

### Missing content
- Re-run indexer: `python api/indexer.py`
- Verify Qdrant collection exists
- Check document count in Qdrant dashboard

## Maintenance

### Adding New Content
1. Add markdown files to `docs/`
2. Update `sidebars.js`
3. Re-run indexer
4. Rebuild and deploy

### Updating Dependencies
```bash
npm update
cd api && pip install -U -r requirements.txt
```

## Cost Estimates

- GitHub Pages: Free
- Qdrant Cloud: Free tier (1GB)
- OpenAI API: ~$0.01 per query
- Neon Postgres: Free tier available
- Backend hosting: $0-20/month depending on provider
