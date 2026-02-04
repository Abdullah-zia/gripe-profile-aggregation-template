/**
 * Apify Service
 * Handles web scraping using Apify Actors for different social media platforms
 */

import { ApifyClient } from 'apify-client';
import type { Platform } from '../utils/urlParser.js';
import { config } from '../config/env.js';

// Initialize Apify client
const client = new ApifyClient({
  token: config.apifyToken,
});
export interface InfluencerData {
  username: string;
  fullName: string;
  bio: string;
  followerCount: number;
  followingCount: number;
  postCount: number;
  isVerified: boolean;
  profileImageUrl: string;
  platform: Platform;
  profileUrl: string;
  externalUrl?: string;
  category?: string;
}

/**
 * Main scraping function - routes to appropriate platform scraper
 */
export async function scrapeInfluencerProfile(
  platform: Platform,
  username: string,
  profileUrl: string
): Promise<InfluencerData> {
  console.log(`🔍 Scraping ${platform} profile: ${username}`);
  
  switch (platform) {
    case 'instagram':
      return await scrapeInstagram(username, profileUrl);
    case 'tiktok':
      return await scrapeTikTok(username, profileUrl);
    case 'twitter':
      return await scrapeTwitter(username, profileUrl);
    case 'youtube':
      return await scrapeYouTube(username, profileUrl);
    case 'facebook':
      return await scrapeFacebook(username, profileUrl);
    default:
      throw new Error(`Unsupported platform: ${platform}`);
  }
}

/**
 * Scrape Instagram profile using Apify Instagram Profile Scraper
 * Actor: apify/instagram-profile-scraper
 */
async function scrapeInstagram(username: string, profileUrl: string): Promise<InfluencerData> {
  try {
    console.log('📷 Starting Instagram scrape...');
    
    // Run the Instagram Profile Scraper Actor
    const run = await client.actor('apify/instagram-profile-scraper').call({
      usernames: [username],
      resultsLimit: 1,
    });

    console.log(`✅ Actor run completed: ${run.id}`);

    // Fetch results from the dataset
    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    
    if (!items || items.length === 0) {
      throw new Error('No data returned from Instagram scraper');
    }

    const profile = items[0] as any;
    console.log(`✅ Successfully scraped @${profile.username}`);

    // Map the response to our standard format
    const influencerData: InfluencerData = {
      username: profile.username || '',
      fullName: profile.fullName || profile.username || '',
      bio: profile.biography || '',
      followerCount: profile.followersCount || 0,
      followingCount: profile.followsCount || 0,
      postCount: profile.postsCount || 0,
      isVerified: profile.verified || profile.isVerified || false,
      profileImageUrl: profile.profilePicUrl || profile.profilePicture || '',
      platform: 'instagram',
      profileUrl,
      externalUrl: profile.externalUrl || profile.externalLinkUrl || '',
    };

    console.log('📦 Mapped data:', {
      username: influencerData.username,
      fullName: influencerData.fullName,
      followers: influencerData.followerCount,
      verified: influencerData.isVerified,
    });

    return influencerData;
  } catch (error: any) {
    console.error('❌ Instagram scraping error:', error.message);
    throw new Error(`Failed to scrape Instagram profile: ${error.message}`);
  }
}

/**
 * Scrape TikTok profile using Apify TikTok Profile Scraper
 * Actor: apidojo/tiktok-profile-scraper (Pay Per Result - highly rated)
 */
async function scrapeTikTok(username: string, profileUrl: string): Promise<InfluencerData> {
  try {
    console.log('🎵 Starting TikTok scrape...');
    
    // Use TikTok profile scraper
    const run = await client.actor('clockworks/tiktok-profile-scraper').call({
      profiles: [username],
    });

    console.log(`✅ Actor run completed: ${run.id}`);

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    
    if (!items || items.length === 0) {
      throw new Error('No data returned from TikTok scraper');
    }
    const profile = items[0] as any;
    console.log(`✅ Successfully scraped @${profile.uniqueId || username}`);
    console.log("profile",profile);
    const influencerData: InfluencerData = {
      username: profile.uniqueId || username,
      fullName: profile.nickname || profile.uniqueId || username,
      bio: profile.signature || profile.desc || '',
      followerCount: profile.followerCount || 0,
      followingCount: profile.followingCount || 0,
      postCount: profile.videoCount || 0,
      isVerified: profile.verified || false,
      profileImageUrl: profile.avatarLarger || profile.avatarMedium || profile.avatar || '',
      platform: 'tiktok',
      profileUrl,
    };

    console.log('📦 Mapped data:', {
      username: influencerData.username,
      fullName: influencerData.fullName,
      followers: influencerData.followerCount,
      verified: influencerData.isVerified,
    });

    return influencerData;
  } catch (error: any) {
    console.error('❌ TikTok scraping error:', error.message);
    throw new Error(`Failed to scrape TikTok profile: ${error.message}`);
  }
}

/**
 * Scrape Twitter/X profile using Apify Twitter Profile Scraper
 * Actor: epctex/twitter-profile-scraper (better rated)
 */
async function scrapeTwitter(username: string, profileUrl: string): Promise<InfluencerData> {
  try {
    console.log('🐦 Starting Twitter/X scrape...');
    
    // Use epctex Twitter profile scraper (better ratings)
    const run = await client.actor('epctex/twitter-profile-scraper').call({
      handles: [username],
    });

    console.log(`✅ Actor run completed: ${run.id}`);

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    
    if (!items || items.length === 0) {
      throw new Error('No data returned from Twitter scraper');
    }

    const profile = items[0] as any;
    console.log(`✅ Successfully scraped @${profile.username || profile.screen_name || username}`);

    const influencerData: InfluencerData = {
      username: profile.username || profile.screen_name || username,
      fullName: profile.name || username,
      bio: profile.description || profile.bio || '',
      followerCount: profile.followers_count || profile.followersCount || 0,
      followingCount: profile.friends_count || profile.followingCount || 0,
      postCount: profile.statuses_count || profile.tweetsCount || 0,
      isVerified: profile.verified || profile.is_blue_verified || false,
      profileImageUrl: profile.profile_image_url_https || profile.profile_image_url || profile.profileImageUrl || '',
      platform: 'twitter',
      profileUrl,
      externalUrl: profile.url || '',
    };

    console.log('📦 Mapped data:', {
      username: influencerData.username,
      fullName: influencerData.fullName,
      followers: influencerData.followerCount,
      verified: influencerData.isVerified,
    });

    return influencerData;
  } catch (error: any) {
    console.error('❌ Twitter scraping error:', error.message);
    throw new Error(`Failed to scrape Twitter profile: ${error.message}`);
  }
}

/**
 * Scrape YouTube channel using Apify YouTube Channel Scraper
 * Actor: apidojo/youtube-channel-information-scraper (Pay Per Result - highly rated)
 */
async function scrapeYouTube(username: string, profileUrl: string): Promise<InfluencerData> {
  try {
    console.log('📺 Starting YouTube scrape...');
    
    // Use YouTube channel information scraper
    const run = await client.actor('apidojo/youtube-channel-information-scraper').call({
      channelUrls: [profileUrl],
    });

    console.log(`✅ Actor run completed: ${run.id}`);

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    
    if (!items || items.length === 0) {
      throw new Error('No data returned from YouTube scraper');
    }

    const channel = items[0] as any;
    console.log(`✅ Successfully scraped ${channel.title || channel.name || username}`);

    const influencerData: InfluencerData = {
      username: channel.customUrl || channel.handle || channel.channelId || username,
      fullName: channel.title || channel.name || username,
      bio: channel.description || '',
      followerCount: channel.subscriberCount || channel.subscribers || 0,
      followingCount: 0, // YouTube doesn't have "following"
      postCount: channel.videoCount || channel.videos || 0,
      isVerified: channel.isVerified || channel.verified || false,
      profileImageUrl: channel.avatar || channel.thumbnail || channel.image || '',
      platform: 'youtube',
      profileUrl,
    };

    console.log('📦 Mapped data:', {
      username: influencerData.username,
      fullName: influencerData.fullName,
      subscribers: influencerData.followerCount,
      verified: influencerData.isVerified,
    });

    return influencerData;
  } catch (error: any) {
    console.error('❌ YouTube scraping error:', error.message);
    throw new Error(`Failed to scrape YouTube profile: ${error.message}`);
  }
}

/**
 * Scrape Facebook profile using Apify Facebook Profile Scraper
 * Actor: apify/facebook-profile-scraper (profile info only)
 */
async function scrapeFacebook(username: string, profileUrl: string): Promise<InfluencerData> {
  try {
    console.log('📘 Starting Facebook scrape...');
    
    // Use Facebook profile scraper
    const run = await client.actor('curious_coder/facebook-profile-scraper').call({
      startUrls: [{ url: profileUrl }],
      maxPosts: 0, // Don't scrape posts, only profile
    });

    console.log(`✅ Actor run completed: ${run.id}`);

    const { items } = await client.dataset(run.defaultDatasetId).listItems();
    
    if (!items || items.length === 0) {
      throw new Error('No data returned from Facebook scraper');
    }

    const profile = items[0] as any;
    console.log(`✅ Successfully scraped ${profile.name || username}`);

    const influencerData: InfluencerData = {
      username: profile.username || username,
      fullName: profile.name || username,
      bio: profile.about || profile.bio || '',
      followerCount: profile.likes || profile.followers || 0,
      followingCount: 0, // Facebook pages don't show following
      postCount: 0, // Not easily available without scraping all posts
      isVerified: profile.verified || false,
      profileImageUrl: profile.profilePicture || profile.profileImage || '',
      platform: 'facebook',
      profileUrl,
      externalUrl: profile.website || '',
    };

    console.log('📦 Mapped data:', {
      username: influencerData.username,
      fullName: influencerData.fullName,
      followers: influencerData.followerCount,
      verified: influencerData.isVerified,
    });

    return influencerData;
  } catch (error: any) {
    console.error('❌ Facebook scraping error:', error.message);
    throw new Error(`Failed to scrape Facebook profile: ${error.message}`);
  }
}

/**
 * Check Apify API token validity
 */
export async function checkApifyConnection(): Promise<boolean> {
  try {
    const user = await client.user().get();
    console.log(`✅ Connected to Apify as: ${user?.username}`);
    return true;
  } catch (error) {
    console.error('❌ Apify connection failed:', error);
    return false;
  }
}
