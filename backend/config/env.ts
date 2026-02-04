/**
 * Environment Configuration
 * Loads and validates environment variables
 */

import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Get current directory in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env file from backend root
dotenv.config({ path: join(__dirname, '../.env') });

// Validate required environment variables
if (!process.env.APIFY_API_TOKEN) {
  console.warn('\n⚠️  WARNING: APIFY_API_TOKEN not found in environment variables');
  console.warn('⚠️  Please create backend/.env file with your Apify token');
  console.warn('⚠️  Get your token from: https://console.apify.com/account/integrations\n');
}

export const config = {
  apifyToken: process.env.APIFY_API_TOKEN || '',
  port: parseInt(process.env.PORT || '3001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
};
