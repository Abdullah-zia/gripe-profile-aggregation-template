/**
 * URL Parser Utility
 * Detects social media platform and extracts username from profile URLs
 */

export type Platform = 'instagram' | 'tiktok' | 'twitter' | 'youtube' | 'facebook';

export interface ParsedUrl {
  platform: Platform;
  username: string;
  originalUrl: string;
}

/**
 * Parse social media profile URL and extract platform and username
 */
export function parseProfileUrl(url: string): ParsedUrl {
  // Clean up URL
  const cleanUrl = url.trim();
  
  // Instagram
  if (cleanUrl.includes('instagram.com')) {
    const username = extractInstagramUsername(cleanUrl);
    return {
      platform: 'instagram',
      username,
      originalUrl: cleanUrl,
    };
  }
  
  // TikTok
  if (cleanUrl.includes('tiktok.com')) {
    const username = extractTikTokUsername(cleanUrl);
    return {
      platform: 'tiktok',
      username,
      originalUrl: cleanUrl,
    };
  }
  
  // Twitter/X
  if (cleanUrl.includes('twitter.com') || cleanUrl.includes('x.com')) {
    const username = extractTwitterUsername(cleanUrl);
    return {
      platform: 'twitter',
      username,
      originalUrl: cleanUrl,
    };
  }
  
  // YouTube
  if (cleanUrl.includes('youtube.com')) {
    const username = extractYouTubeUsername(cleanUrl);
    return {
      platform: 'youtube',
      username,
      originalUrl: cleanUrl,
    };
  }
  
  // Facebook
  if (cleanUrl.includes('facebook.com') || cleanUrl.includes('fb.com')) {
    const username = extractFacebookUsername(cleanUrl);
    return {
      platform: 'facebook',
      username,
      originalUrl: cleanUrl,
    };
  }
  
  throw new Error('Unsupported platform. Supported: Instagram, TikTok, Twitter/X, YouTube, Facebook');
}

/**
 * Extract username from Instagram URL
 * Examples:
 * - https://instagram.com/cristiano → cristiano
 * - https://www.instagram.com/@cristiano/ → cristiano
 * - https://instagram.com/cristiano?hl=en → cristiano
 */
function extractInstagramUsername(url: string): string {
  const match = url.match(/instagram\.com\/@?([a-zA-Z0-9_.]+)/);
  if (!match || !match[1]) {
    throw new Error('Invalid Instagram URL format');
  }
  return match[1];
}

/**
 * Extract username from TikTok URL
 * Examples:
 * - https://tiktok.com/@charlidamelio → charlidamelio
 * - https://www.tiktok.com/@charlidamelio/video/123 → charlidamelio
 */
function extractTikTokUsername(url: string): string {
  const match = url.match(/tiktok\.com\/@([a-zA-Z0-9_.]+)/);
  if (!match || !match[1]) {
    throw new Error('Invalid TikTok URL format');
  }
  return match[1];
}

/**
 * Extract username from Twitter/X URL
 * Examples:
 * - https://twitter.com/elonmusk → elonmusk
 * - https://x.com/elonmusk → elonmusk
 */
function extractTwitterUsername(url: string): string {
  const match = url.match(/(?:twitter|x)\.com\/([a-zA-Z0-9_]+)/);
  if (!match || !match[1]) {
    throw new Error('Invalid Twitter/X URL format');
  }
  return match[1];
}

/**
 * Extract channel/user from YouTube URL
 * Examples:
 * - https://youtube.com/@MrBeast → MrBeast
 * - https://youtube.com/c/MrBeast → MrBeast
 * - https://youtube.com/channel/UCX6OQ3DkcsbYNE6H8uQQuVA → UCX6OQ3DkcsbYNE6H8uQQuVA
 */
function extractYouTubeUsername(url: string): string {
  // Handle @username format
  const atMatch = url.match(/youtube\.com\/@([a-zA-Z0-9_.-]+)/);
  if (atMatch && atMatch[1]) {
    return atMatch[1];
  }
  
  // Handle /c/username or /user/username format
  const channelMatch = url.match(/youtube\.com\/(?:c|user)\/([a-zA-Z0-9_.-]+)/);
  if (channelMatch && channelMatch[1]) {
    return channelMatch[1];
  }
  
  // Handle channel ID format
  const idMatch = url.match(/youtube\.com\/channel\/([a-zA-Z0-9_-]+)/);
  if (idMatch && idMatch[1]) {
    return idMatch[1];
  }
  
  throw new Error('Invalid YouTube URL format');
}

/**
 * Extract username from Facebook URL
 * Examples:
 * - https://facebook.com/zuck → zuck
 * - https://www.facebook.com/zuck/ → zuck
 * - https://fb.com/zuck → zuck
 */
function extractFacebookUsername(url: string): string {
  const match = url.match(/(?:facebook|fb)\.com\/([a-zA-Z0-9.]+)/);
  if (!match || !match[1]) {
    throw new Error('Invalid Facebook URL format');
  }
  return match[1];
}

/**
 * Validate if URL is a valid social media profile URL
 */
export function isValidProfileUrl(url: string): boolean {
  try {
    parseProfileUrl(url);
    return true;
  } catch {
    return false;
  }
}
