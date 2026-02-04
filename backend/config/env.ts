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
if (!process.env.RAPIDAPI_KEY) {
  console.warn('\n⚠️  WARNING: RAPIDAPI_KEY not found in environment variables');
  console.warn('⚠️  Please add your RapidAPI key to backend/.env file');
  console.warn('⚠️  Get your key from: https://rapidapi.com/\n');
}

export const config = {
  apifyToken: process.env.APIFY_API_TOKEN || '',
  rapidApiKey: process.env.RAPIDAPI_KEY || '',
  port: parseInt(process.env.PORT || '3001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
};
