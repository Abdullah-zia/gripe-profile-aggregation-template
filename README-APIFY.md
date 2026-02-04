# Influencer Scraping MVP with Apify

This is an MVP implementation that allows admins to automatically scrape influencer data from social media platforms using Apify.

## Features

✅ **Multi-Platform Support**: Instagram, TikTok, Twitter/X, YouTube
✅ **AI-Powered Scraping**: Uses Apify Actors to extract profile data
✅ **Auto-Fill Forms**: Scraped data automatically fills admin form
✅ **Real-time Preview**: See profile data before saving
✅ **Manual Override**: Edit any field before saving

## Setup Instructions

### 1. Get Apify API Token

1. Sign up at [apify.com](https://apify.com)
2. Go to Settings → Integrations → API tokens
3. Copy your API token
4. You get **$5 free credits** per month (enough for ~10-20 profiles)

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file from example
cp .env.example .env

# Add your Apify token to .env
echo "APIFY_API_TOKEN=your_token_here" > .env

# Start backend server
npm run dev
```

Backend will run on: `http://localhost:3001`

### 3. Frontend Setup

```bash
# Navigate to frontend folder (root directory)
cd ..

# Install dependencies (if not already installed)
npm install

# Start frontend
npm run dev
```

Frontend will run on: `http://localhost:5173`

## Usage

1. Open the app in your browser: `http://localhost:5173`
2. Paste any social media profile URL (Instagram, TikTok, Twitter, or YouTube)
3. Click "AI Scrape" button
4. Wait 10-30 seconds for scraping to complete
5. Review the auto-filled data
6. Edit any fields if needed
7. Click "Save Influencer"

### Example URLs to Test

**Instagram:**
- `https://instagram.com/cristiano` (Cristiano Ronaldo)
- `https://www.instagram.com/leomessi/` (Lionel Messi)

**TikTok:**
- `https://www.tiktok.com/@charlidamelio` (Charli D'Amelio)
- `https://www.tiktok.com/@khaby.lame` (Khaby Lame)

**Twitter/X:**
- `https://twitter.com/elonmusk` (Elon Musk)
- `https://x.com/MrBeast` (MrBeast)

**YouTube:**
- `https://www.youtube.com/@MrBeast` (MrBeast)
- `https://www.youtube.com/@PewDiePie` (PewDiePie)

## Architecture

```
┌─────────────┐
│   Frontend  │ ← User pastes URL
│  (React)    │
└─────┬───────┘
      │
      │ HTTP POST /api/scrape
      ↓
┌─────────────┐
│   Backend   │ ← Express API
│  (Node.js)  │
└─────┬───────┘
      │
      ├→ URL Parser (detect platform)
      ↓
┌─────────────┐
│   Apify     │ ← Cloud scraping service
│   Client    │
└─────┬───────┘
      │
      │ Calls Instagram/TikTok/Twitter/YouTube Actors
      ↓
┌─────────────┐
│  Social     │ ← Instagram, TikTok, etc.
│  Media      │
└─────────────┘
```

## API Endpoints

### POST /api/scrape
Scrape influencer profile from URL

**Request:**
```json
{
  "profileUrl": "https://instagram.com/cristiano"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "username": "cristiano",
    "fullName": "Cristiano Ronaldo",
    "bio": "Professional footballer...",
    "followerCount": 643000000,
    "followingCount": 567,
    "postCount": 3820,
    "isVerified": true,
    "profileImageUrl": "https://...",
    "platform": "instagram",
    "profileUrl": "https://instagram.com/cristiano"
  }
}
```

### POST /api/validate-url
Validate if URL is supported

### GET /api/health
Health check endpoint

## Costs

**Free Tier:**
- $5/month in credits (free)
- ~10-20 profile scrapes per month
- Perfect for MVP testing

**Estimated Costs:**
- Instagram profile: ~$0.20-0.50
- TikTok profile: ~$0.30-0.60
- Twitter profile: ~$0.20-0.40
- YouTube channel: ~$0.30-0.50

**Paid Plans:**
- Starter: $49/month (~100-200 profiles)
- Team: $499/month (~1000-2000 profiles)

## Troubleshooting

### Backend won't start
- Make sure you created `.env` file in backend folder
- Check if port 3001 is available
- Verify Apify token is correct

### Scraping fails
- Check your Apify credits: [console.apify.com](https://console.apify.com/billing)
- Some profiles might be private or deleted
- Rate limits: wait a few seconds between scrapes

### CORS errors
- Make sure backend is running on port 3001
- Check if frontend API_URL matches backend port

## File Structure

```
backend/
├── index.ts              # Main server file
├── routes/
│   └── scrapeRoutes.ts   # API routes
├── services/
│   └── apifyService.ts   # Apify scraping logic
├── utils/
│   └── urlParser.ts      # URL parsing utilities
├── .env                  # Environment variables (create this)
├── .env.example          # Example env file
└── package.json

src/
├── components/
│   ├── AdminInfluencerForm.tsx      # Main form component
│   └── AdminInfluencerForm.css      # Styling
└── App.tsx               # Updated to show admin form
```

## Next Steps

After MVP testing, you can:

1. **Add Database**: Store influencers in MongoDB/PostgreSQL
2. **Add Authentication**: Protect admin routes
3. **Add AI Enrichment**: Use OpenAI to generate summaries
4. **Add Caching**: Avoid re-scraping same profiles
5. **Add Background Jobs**: Queue scraping tasks
6. **Add More Platforms**: LinkedIn, Facebook, etc.

## Support

- Apify Documentation: [docs.apify.com](https://docs.apify.com)
- Apify Actors Store: [apify.com/store](https://apify.com/store)
- Get Help: [help.apify.com](https://help.apify.com)

## License

MIT
