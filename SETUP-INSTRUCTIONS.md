# 🚀 Quick Setup Guide - Apify MVP

Follow these steps to get your influencer scraping MVP running in 5 minutes!

## Step 1: Get Apify API Token (2 minutes)

1. Go to [apify.com](https://apify.com) and create a free account
2. After signup, go to Settings → Integrations → API tokens
3. Click "Create new token"
4. Copy your API token (starts with `apify_api_...`)

**Free Tier Includes:**
- $5 worth of credits per month
- ~10-20 profile scrapes
- Perfect for testing!

## Step 2: Backend Setup (1 minute)

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
echo "APIFY_API_TOKEN=your_actual_token_here" > .env
echo "PORT=3001" >> .env

# Start backend server
npm run dev
```

You should see:
```
🚀 Backend server running!
📍 Server: http://localhost:3001
```

**Keep this terminal running!**

## Step 3: Frontend Setup (1 minute)

Open a **NEW terminal** window:

```bash
# Go to project root (if you're in backend folder)
cd ..

# Start frontend
npm run dev
```

You should see:
```
Local: http://localhost:5173
```

## Step 4: Test It! (1 minute)

1. Open your browser: `http://localhost:5173`
2. You'll see the admin form
3. Paste this URL: `https://instagram.com/cristiano`
4. Click "✨ AI Scrape"
5. Wait 10-20 seconds
6. See the magic! 🎉

## Troubleshooting

### "APIFY_API_TOKEN not set"
- Make sure you created `.env` file in the `backend` folder
- Check the token is correct (no quotes needed)

### "Failed to scrape profile"
- Check your Apify credits: [console.apify.com/billing](https://console.apify.com/billing)
- Try a different profile URL
- Make sure the profile is public

### Backend not starting
```bash
# Check if port 3001 is in use
lsof -i :3001

# Kill any process using it
kill -9 <PID>

# Try again
npm run dev
```

### CORS errors
- Make sure backend is running on port 3001
- Check browser console for detailed errors

## Test URLs

Try these popular influencers:

**Instagram:**
- `https://instagram.com/cristiano` (Cristiano Ronaldo - 643M followers)
- `https://instagram.com/leomessi` (Lionel Messi - 508M followers)
- `https://instagram.com/therock` (Dwayne Johnson - 396M followers)

**TikTok:**
- `https://www.tiktok.com/@khaby.lame` (Khaby Lame - 162M followers)
- `https://www.tiktok.com/@charlidamelio` (Charli D'Amelio - 155M followers)

**Twitter/X:**
- `https://twitter.com/elonmusk` (Elon Musk)
- `https://twitter.com/MrBeast` (MrBeast)

**YouTube:**
- `https://www.youtube.com/@MrBeast` (MrBeast)
- `https://www.youtube.com/@PewDiePie` (PewDiePie)

## What Gets Scraped?

For each influencer, you'll get:
- ✅ Username
- ✅ Full name
- ✅ Bio/description
- ✅ Follower count
- ✅ Following count
- ✅ Post/video count
- ✅ Verified status
- ✅ Profile picture URL
- ✅ Platform
- ✅ External links (if any)

## Monitoring Usage

Check your Apify usage:
1. Go to [console.apify.com](https://console.apify.com)
2. Click "Billing" in sidebar
3. See your credit usage and remaining balance

## Next Steps

Once MVP is working, you can add:
1. **Database** - Save influencers to MongoDB/PostgreSQL
2. **Authentication** - Add admin login
3. **AI Enrichment** - Use OpenAI to generate summaries
4. **Caching** - Avoid re-scraping same profiles
5. **More platforms** - LinkedIn, Facebook, etc.

## Getting Help

- **Apify Docs**: [docs.apify.com](https://docs.apify.com)
- **Actor Store**: [apify.com/store](https://apify.com/store)
- **Support**: [help.apify.com](https://help.apify.com)

---

**Estimated Time to Production-Ready:**
- MVP (done!): ✅
- Add database: ~2 hours
- Add authentication: ~3 hours
- Add AI enrichment: ~2 hours
- Production deployment: ~2 hours

**Total**: ~10 hours to fully production-ready system
