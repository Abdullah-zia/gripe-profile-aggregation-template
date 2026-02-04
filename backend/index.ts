/**
 * Backend Server - Influencer Scraping API
 */

import './config/env.js'; // Load environment variables first
import express from 'express';
import cors from 'cors';
import scrapeRoutes from './routes/scrapeRoutes.js';
import imageProxy from './routes/imageProxy.js';
import { checkApifyConnection } from './services/apifyService.js';
import { config } from './config/env.js';
const app = express();
const PORT = config.port;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api', scrapeRoutes);
app.use('/api', imageProxy);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Influencer Scraping API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/health',
      scrape: 'POST /api/scrape',
      validateUrl: 'POST /api/validate-url',
    },
  });
});

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    error: err.message || 'Internal server error',
  });
});

// Start server
async function startServer() {
  // Check if Apify token is configured
  if (!config.apifyToken) {
    console.warn('⚠️  WARNING: APIFY_API_TOKEN not set in environment variables');
    console.warn('⚠️  Please create a .env file and add your Apify token');
    console.warn('⚠️  Get your token from: https://console.apify.com/account/integrations\n');
  } else {
    // Test Apify connection
    console.log('🔑 Apify token found, testing connection...');
    await checkApifyConnection();
  }

  app.listen(PORT, () => {
    console.log('\n🚀 Backend server running!');
    console.log(`📍 Server: http://localhost:${PORT}`);
    console.log(`📍 API: http://localhost:${PORT}/api`);
    console.log(`📍 Health: http://localhost:${PORT}/api/health\n`);
  });
}

startServer().catch(console.error);
