/**
 * Scraping API Routes
 */

import express from 'express';
import { parseProfileUrl } from '../utils/urlParser.js';
import { scrapeInfluencerProfile } from '../services/rapidApiService.js';

const router = express.Router();

/**
 * POST /api/scrape
 * Scrape influencer profile from social media URL
 */
router.post('/scrape', async (req, res) => {
  try {
    const { profileUrl } = req.body;

    // Validation
    if (!profileUrl) {
      return res.status(400).json({
        success: false,
        error: 'profileUrl is required',
      });
    }

    // Parse URL to detect platform and username
    let parsedUrl;
    try {
      parsedUrl = parseProfileUrl(profileUrl);
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        error: error.message,
      });
    }

    console.log(`\n🚀 Scraping request:`, parsedUrl);

    // Scrape profile using RapidAPI
    const influencerData = await scrapeInfluencerProfile(
      parsedUrl.platform,
      parsedUrl.username,
      parsedUrl.originalUrl
    );

    console.log(`✅ Scraping completed successfully\n`);

    return res.status(200).json({
      success: true,
      data: influencerData,
    });

  } catch (error: any) {
    console.error('❌ Scraping failed:', error.message);
    
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to scrape profile',
    });
  }
});

/**
 * POST /api/validate-url
 * Validate if URL is a supported social media profile URL
 */
router.post('/validate-url', async (req, res) => {
  try {
    const { profileUrl } = req.body;

    if (!profileUrl) {
      return res.status(400).json({
        success: false,
        error: 'profileUrl is required',
      });
    }

    const parsed = parseProfileUrl(profileUrl);

    return res.status(200).json({
      success: true,
      valid: true,
      platform: parsed.platform,
      username: parsed.username,
    });

  } catch (error: any) {
    return res.status(200).json({
      success: true,
      valid: false,
      error: error.message,
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
});

export default router;
