# ⚡ Quick Start Commands

## First Time Setup

```bash
# 1. Get Apify token from https://apify.com (free account)

# 2. Setup Backend
cd backend
npm install
echo "APIFY_API_TOKEN=your_token_here" > .env
npm run dev

# 3. Setup Frontend (new terminal)
cd ..
npm run dev

# 4. Open browser: http://localhost:5173
```

## Daily Usage

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## Test with Example URL

Paste this in the form:
```
https://instagram.com/cristiano
```

Click "✨ AI Scrape" and wait ~15 seconds!

---

**Need help?** Check `SETUP-INSTRUCTIONS.md` for detailed guide.
