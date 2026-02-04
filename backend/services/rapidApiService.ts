/**
 * RapidAPI Service
 * Handles social media data scraping via RapidAPI
 */

import { config } from '../config/env.js';
import { Platform } from '../utils/urlParser.js';
import { InfluencerProfile } from '../types/index.js';

/**
 * Check RapidAPI connection
 */
export async function checkRapidApiConnection(): Promise<void> {
  if (!config.rapidApiKey) {
    throw new Error('RAPIDAPI_KEY is not configured');
  }
  console.log('✅ RapidAPI key configured');
}

/**
 * Map internal profile format to frontend expected format
 */
function mapToFrontendFormat(profile: InfluencerProfile): any {
  return {
    platform: profile.platform,
    username: profile.username,
    fullName: profile.displayName,
    bio: profile.bio,
    profileImageUrl: profile.profilePicture,
    isVerified: profile.isVerified,
    followerCount: profile.followers,
    followingCount: profile.following,
    postCount: profile.totalPosts,
    engagementRate: profile.engagementRate,
    avgLikes: profile.avgLikes,
    avgComments: profile.avgComments,
    avgViews: profile.avgViews,
    profileUrl: profile.profileUrl,
    scrapedAt: profile.scrapedAt,
  };
}

/**
 * Scrape influencer profile from social media platform
 */
export async function scrapeInfluencerProfile(
  platform: Platform,
  username: string,
  originalUrl: string
): Promise<InfluencerProfile> {
  console.log(`\n🔍 Scraping ${platform} profile: @${username}`);

  switch (platform) {
    case 'instagram':
      return await scrapeInstagramProfile(username, originalUrl);
    case 'tiktok':
      return await scrapeTikTokProfile(username, originalUrl);
    default:
      throw new Error(`Platform ${platform} is not yet supported with RapidAPI`);
  }
}

/**
 * Scrape Instagram profile using RapidAPI
 */
async function scrapeInstagramProfile(
  username: string,
  originalUrl: string
): Promise<InfluencerProfile> {
  console.log('📸 Starting Instagram scrape...',config.rapidApiKey);

  try {
    const response2 = await fetch(
      `https://instagram-api-fast-reliable-data-scraper.p.rapidapi.com/user_id_by_username?username=${username}`,
      {
        method: 'GET',
        headers: {
          'x-rapidapi-host': 'instagram-api-fast-reliable-data-scraper.p.rapidapi.com',
          'x-rapidapi-key': config.rapidApiKey,
        },
      }
    );
    const data2 = await response2.json();
    console.log("data2",data2);
    const response = await fetch(
      `https://instagram-api-fast-reliable-data-scraper.p.rapidapi.com/profile?user_id=${data2?.UserID}`,
      {
        method: 'GET',
        headers: {
          'x-rapidapi-host': 'instagram-api-fast-reliable-data-scraper.p.rapidapi.com',
          'x-rapidapi-key': config.rapidApiKey,
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Instagram API error: ${response.status} - ${errorText}`);
    }

    const userData = await response.json();
    console.log("userData",userData);
    // Check if user data exists
    if (!userData) {
      throw new Error('Instagram profile not found or private');
    }


    // Calculate engagement rate
    // const totalEngagements = (userData.edge_followed_by?.count || 0);
    // const engagementRate = totalEngagements > 0 
    //   ? ((userData.edge_owner_to_timeline_media?.count || 0) / totalEngagements) * 100 
    //   : 0;

    const profile: InfluencerProfile = {
      platform: 'instagram',
      username: userData?.username,
      displayName: userData.full_name || userData.username,
      is_private: userData?.is_private,
      bio: userData.biography || '',
      profilePicture: userData.profile_pic_url || userData.profile_pic_url || '',
      isVerified: userData.is_verified || false,
      media_count: userData.media_count,
      followers: userData.follower_count || 0,
      following: userData.following_count || 0,
      totalPosts: userData.media_count || 0,
    };

    return mapToFrontendFormat(profile);
  } catch (error: any) {
    console.error('❌ Instagram scraping error:', error.message);
    throw new Error(`Failed to scrape Instagram profile: ${error.message}`);
  }
}

/**
 * Scrape TikTok profile using RapidAPI
 */
async function scrapeTikTokProfile(
  username: string,
  originalUrl: string
): Promise<InfluencerProfile> {
  console.log('🎵 Starting TikTok scrape...');

  try {
    // Remove @ symbol if present
    const cleanUsername = username.replace('@', '');

    const response = await fetch(
      `https://tiktok-scraper7.p.rapidapi.com/user/info?unique_id=${cleanUsername}`,
      {
        method: 'GET',
        headers: {
          'x-rapidapi-host': 'tiktok-scraper7.p.rapidapi.com',
          'x-rapidapi-key': config.rapidApiKey,
        },
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`TikTok API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();

    // Check if user data exists
    if (!data.data || !data.data.user) {
      throw new Error('TikTok profile not found or private');
    }

    const userData = data.data.user;
    const stats = data.data.stats || {};

    // Calculate engagement rate
    const followers = stats.followerCount || 0;
    const totalLikes = stats.heartCount || 0;
    const totalVideos = stats.videoCount || 0;
    
    const avgLikes = totalVideos > 0 ? totalLikes / totalVideos : 0;
    const engagementRate = followers > 0 ? (avgLikes / followers) * 100 : 0;

    const profile: InfluencerProfile = {
      platform: 'tiktok',
      username: userData.uniqueId || cleanUsername,
      displayName: userData.nickname || userData.uniqueId || cleanUsername,
      bio: userData.signature || '',
      profilePicture: userData.avatarLarger || userData.avatarMedium || userData.avatarThumb || '',
      isVerified: userData.verified || false,
      followers: followers,
      following: stats.followingCount || 0,
      totalPosts: totalVideos,
      engagementRate: parseFloat(engagementRate.toFixed(2)),
      avgLikes: Math.round(avgLikes),
      avgViews: stats.videoCount > 0 ? Math.round(stats.playCount / stats.videoCount) : 0,
      scrapedAt: new Date().toISOString(),
      profileUrl: originalUrl,
    };

    return mapToFrontendFormat(profile);
  } catch (error: any) {
    console.error('❌ TikTok scraping error:', error.message);
    throw new Error(`Failed to scrape TikTok profile: ${error.message}`);
  }
}
