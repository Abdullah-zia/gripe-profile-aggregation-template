/**
 * Image Proxy Route
 * Proxies external images to avoid CORS issues
 */

import express from 'express';

const router = express.Router();

/**
 * GET /api/image-proxy
 * Proxy external images to avoid CORS
 */
router.get('/image-proxy', async (req, res) => {
  try {
    const { url } = req.query;

    if (!url || typeof url !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'url parameter is required',
      });
    }

    // Validate URL
    try {
      new URL(url);
    } catch {
      return res.status(400).json({
        success: false,
        error: 'Invalid URL format',
      });
    }

    // Fetch the image
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.status}`);
    }

    // Get content type
    const contentType = response.headers.get('content-type') || 'image/jpeg';
    
    // Set response headers
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours
    res.setHeader('Access-Control-Allow-Origin', '*');

    // Stream the image
    const buffer = await response.arrayBuffer();
    res.send(Buffer.from(buffer));

  } catch (error: any) {
    console.error('Image proxy error:', error.message);
    
    // Return a placeholder image on error
    res.redirect(`https://ui-avatars.com/api/?name=User&size=200&background=667eea&color=fff`);
  }
});

export default router;
