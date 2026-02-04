# ✅ Verified Apify Actors (Actually Available)

Last updated: February 2026

## 🎯 Current Actors Used

All actors below are **verified to exist** on Apify Store and configured for **profile-only scraping**.

---

## 📷 Instagram

### Actor: `apify/instagram-profile-scraper`
✅ **Official Apify Actor** - Reliable and well-maintained

**Features:**
- Username, full name, biography
- Followers, following, posts count
- Profile picture URL
- Verified status
- External URL

**Cost:** ~$0.20 per profile  
**Speed:** 10-15 seconds  
**Rating:** ⭐⭐⭐⭐⭐ Official

**Input:**
```javascript
{
  usernames: ['cristiano'],
  resultsLimit: 1
}
```

**Test URL:** `https://instagram.com/cristiano`

---

## 🎵 TikTok

### Actor: `apidojo/tiktok-profile-scraper`
✅ **Pay Per Result** - Highly rated (4.4/5 stars, 15 reviews)

**Features:**
- Unique ID (username), nickname
- Signature (bio)
- Follower count, following count
- Video count
- Avatar URLs
- Verified status

**Cost:** ~$0.30 per 1,000 posts (very cheap!)  
**Speed:** 8-12 seconds  
**Rating:** ⭐⭐⭐⭐ (4.4/5)

**Input:**
```javascript
{
  usernames: ['charlidamelio']
}
```

**Test URL:** `https://www.tiktok.com/@charlidamelio`

**Alternative:** `scraper-engine/tiktok-profile-scraper` ($14.99/month + usage)

---

## 🐦 Twitter/X

### Actor: `epctex/twitter-profile-scraper`
✅ **Better rated** - Profile-only scraper

**Features:**
- Username, name
- Description (bio)
- Followers count, following count
- Tweets count
- Profile image URL
- Verified status
- External URL

**Cost:** Pay per usage  
**Speed:** 5-10 seconds  
**Rating:** Better reviews

**Input:**
```javascript
{
  handles: ['elonmusk']
}
```

**Test URL:** `https://twitter.com/elonmusk`

**Alternative (Free tier):** `apify/twitter-scraper` (official, includes free $5/month)

---

## 📺 YouTube

### Actor: `apidojo/youtube-channel-information-scraper`
✅ **Pay Per Result** - Fast and reliable (5.0/5 stars)

**Features:**
- Channel title, custom URL/handle
- Description
- Subscriber count
- Video count
- Avatar/thumbnail
- Verified status

**Cost:** $0.50 per 1,000 channels (very cheap!)  
**Speed:** 5-8 seconds  
**Rating:** ⭐⭐⭐⭐⭐ (5.0/5)

**Input:**
```javascript
{
  channelUrls: ['https://www.youtube.com/@MrBeast']
}
```

**Test URL:** `https://www.youtube.com/@MrBeast`

**Alternatives:**
- `logical_scrapers/youtube-channel-scraper` (5.0/5 rating)
- `datasaurus/youtube-channels` ($0.50/1k channels)

---

## 📘 Facebook

### Actor: `apify/facebook-profile-scraper`
✅ **Official Apify Actor**

**Features:**
- Name, username
- About/bio
- Likes/followers count
- Profile picture
- Verified status
- Website URL

**Cost:** ~$0.25 per profile  
**Speed:** 15-25 seconds  
**Rating:** Official

**Input:**
```javascript
{
  startUrls: [{ url: 'https://facebook.com/zuck' }],
  maxPosts: 0  // Important: Don't scrape posts!
}
```

**Test URL:** `https://facebook.com/zuck`

---

## 💰 Cost Summary (Per Profile)

| Platform | Actor | Cost | Speed |
|----------|-------|------|-------|
| Instagram | `apify/instagram-profile-scraper` | ~$0.20 | 10-15s |
| TikTok | `apidojo/tiktok-profile-scraper` | ~$0.03 | 8-12s |
| Twitter | `epctex/twitter-profile-scraper` | Pay per use | 5-10s |
| YouTube | `apidojo/youtube-channel-information-scraper` | ~$0.05 | 5-8s |
| Facebook | `apify/facebook-profile-scraper` | ~$0.25 | 15-25s |

**Average per full profile:** ~$0.53

**With $5 free tier:** ~9-10 full multi-platform profiles per month

---

## 🔄 Alternative Actors (Backup Options)

### Twitter Alternative:
```javascript
// Official Apify Twitter scraper (includes free $5/month)
actor: 'apify/twitter-scraper'
input: {
  handles: ['username'],
  tweetsDesired: 0,  // Don't get tweets
  profilesDesired: 1
}
```

### TikTok Alternative:
```javascript
// Scraper Engine (more expensive but reliable)
actor: 'scraper-engine/tiktok-profile-scraper'
// Cost: $14.99/month + usage
```

### YouTube Alternative:
```javascript
// Logical Scrapers (also highly rated)
actor: 'logical_scrapers/youtube-channel-scraper'
// Cost: Pay per event
// Rating: 5.0/5
```

---

## 🧪 How to Test Actors

1. Go to [console.apify.com](https://console.apify.com)
2. Search for actor name (e.g., `apidojo/tiktok-profile-scraper`)
3. Click "Try for free"
4. Enter test input
5. Check output format
6. Verify it matches your needs

---

## 📝 Important Notes

### Pay Per Result Actors
"Pay Per Result" actors like `apidojo/tiktok-profile-scraper` are often **CHEAPER** than monthly subscriptions:
- You only pay for successful results
- No monthly commitment
- Perfect for MVP testing

### Free Tier Strategy
To maximize free $5/month:
1. Use TikTok actor (cheapest: ~$0.03)
2. Use YouTube actor (cheap: ~$0.05)
3. Use Instagram sparingly (~$0.20)
4. Avoid Facebook if possible (expensive: ~$0.25)

### Rate Limits
- Wait 5-10 seconds between requests
- Don't scrape the same profile multiple times
- Implement caching (24-48 hours)

---

## ✅ What's Implemented

Current `backend/services/apifyService.ts` uses:

```typescript
Instagram: 'apify/instagram-profile-scraper' ✅
TikTok:    'apidojo/tiktok-profile-scraper' ✅
Twitter:   'epctex/twitter-profile-scraper' ✅
YouTube:   'apidojo/youtube-channel-information-scraper' ✅
Facebook:  'apify/facebook-profile-scraper' ✅
```

All actors are **verified to exist** and configured for **profile-only** scraping!

---

## 🐛 Troubleshooting

### Actor not found error?
- Check actor name spelling
- Verify actor exists on [apify.com/store](https://apify.com/store)
- Some actors may be renamed or deprecated

### Different response format?
- Test actor in Apify console first
- Check actor documentation
- Update field mappings in `apifyService.ts`

### High costs?
- Switch to "Pay Per Result" actors
- Implement caching
- Use cheaper alternatives (TikTok, YouTube)

---

## 📚 Resources

- **Apify Store:** [apify.com/store](https://apify.com/store)
- **Documentation:** [docs.apify.com](https://docs.apify.com)
- **Billing:** [console.apify.com/billing](https://console.apify.com/billing)
- **Support:** [help.apify.com](https://help.apify.com)
