/**
 * Type definitions for the application
 */

import { Platform } from '../utils/urlParser.js';

export interface InfluencerProfile {
  platform: Platform;
  username: string;
  displayName: string;
  bio: string;
  profilePicture: string;
  isVerified: boolean;
  followers: number;
  following: number;
  totalPosts: number;
  engagementRate?: number;
  avgLikes?: number;
  avgComments?: number;
  avgViews?: number;
  scrapedAt: string;
  profileUrl: string;
}

export interface ScrapeResponse {
  success: boolean;
  data?: InfluencerProfile;
  error?: string;
}

export interface ValidationResponse {
  success: boolean;
  valid: boolean;
  platform?: Platform;
  username?: string;
  error?: string;
}
