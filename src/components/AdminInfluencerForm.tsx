/**
 * Admin Influencer Form Component
 * Allows admin to scrape influencer data by pasting social media URLs
 */

import { useState } from 'react';
import './AdminInfluencerForm.css';

interface InfluencerData {
  username: string;
  fullName: string;
  bio: string;
  followerCount: number;
  followingCount: number;
  postCount: number;
  isVerified: boolean;
  profileImageUrl: string;
  platform: string;
  profileUrl: string;
  externalUrl?: string;
}

const API_URL = 'http://localhost:3001/api';

export default function AdminInfluencerForm() {
  const [profileUrl, setProfileUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [scrapedData, setScrapedData] = useState<InfluencerData | null>(null);
  
  // Form fields (either scraped or manually entered)
  const [formData, setFormData] = useState({
    username: '',
    fullName: '',
    bio: '',
    followerCount: '',
    followingCount: '',
    postCount: '',
    isVerified: false,
    profileImageUrl: '',
    platform: '',
    externalUrl: '',
  });

  // Handle AI scraping
  const handleScrape = async () => {
    if (!profileUrl.trim()) {
      setError('Please enter a profile URL');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      console.log('🔍 Scraping profile:', profileUrl);
      
      const response = await fetch(`${API_URL}/scrape`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ profileUrl }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to scrape profile');
      }

      const data = result.data;
      setScrapedData(data);

      // Auto-fill form with scraped data
      setFormData({
        username: data.username,
        fullName: data.fullName,
        bio: data.bio,
        followerCount: data.followerCount.toString(),
        followingCount: data.followingCount.toString(),
        postCount: data.postCount.toString(),
        isVerified: data.isVerified,
        profileImageUrl: data.profileImageUrl,
        platform: data.platform,
        externalUrl: data.externalUrl || '',
      });

      setSuccess('✅ Profile scraped successfully! Review and save the data below.');
    } catch (err: any) {
      console.error('Scraping error:', err);
      setError(err.message || 'Failed to scrape profile');
    } finally {
      setLoading(false);
    }
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real app, this would save to database
    console.log('💾 Saving influencer data:', formData);
    
    setSuccess('✅ Influencer saved successfully!');
    
    // Reset form
    setTimeout(() => {
      setProfileUrl('');
      setFormData({
        username: '',
        fullName: '',
        bio: '',
        followerCount: '',
        followingCount: '',
        postCount: '',
        isVerified: false,
        profileImageUrl: '',
        platform: '',
        externalUrl: '',
      });
      setScrapedData(null);
      setSuccess(null);
    }, 2000);
  };

  // Handle manual input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        {/* tailwind css color white */}
        <h1 className="text-2xl text-white">Add Influencer</h1>
        <p>Paste a social media profile URL to automatically scrape information</p>
      </div>

      {/* URL Input Section */}
      <div className="scrape-section">
        <div className="url-input-group">
          <input
            type="text"
            value={profileUrl}
            onChange={(e) => setProfileUrl(e.target.value)}
            placeholder="Paste Instagram, TikTok, Twitter, or YouTube profile URL..."
            className="url-input"
            disabled={loading}
          />
          <button
            onClick={handleScrape}
            disabled={loading || !profileUrl.trim()}
            className="scrape-button"
          >
            {loading ? (
              <>
                <span className="spinner"></span>
                Scraping...
              </>
            ) : (
              <>
                <span className="ai-icon">✨</span>
                AI Scrape
              </>
            )}
          </button>
        </div>

        <div className="supported-platforms">
          <span>Supported:</span>
          <span className="platform-badge">📷 Instagram</span>
          <span className="platform-badge">🎵 TikTok</span>
          <span className="platform-badge">🐦 Twitter/X</span>
          <span className="platform-badge">📺 YouTube</span>
          <span className="platform-badge">📘 Facebook</span>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="message error-message">
          ❌ {error}
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="message success-message">
          {success}
        </div>
      )}

      {/* Form Section (shown after scraping or for manual entry) */}
      {(scrapedData || formData.username) && (
        <form onSubmit={handleSubmit} className="influencer-form">
          <h2>Influencer Information</h2>

          {/* Profile Image Preview */}
          {formData.profileImageUrl && (
            <div className="profile-preview">
              <img 
                src={`${API_URL}/image-proxy?url=${encodeURIComponent(formData.profileImageUrl)}`}
                alt={formData.fullName}
                onError={(e) => {
                  // Fallback to a placeholder if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.onerror = null; // Prevent infinite loop
                  target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.fullName)}&size=200&background=667eea&color=fff&bold=true`;
                }}
              />
              {formData.isVerified && <span className="verified-badge">✓ Verified</span>}
            </div>
          )}

          <div className="form-grid">
            {/* Platform */}
            <div className="form-group">
              <label>Platform *</label>
              <select
                name="platform"
                value={formData.platform}
                onChange={handleInputChange}
                required
              >
                <option value="">Select platform</option>
                <option value="instagram">Instagram</option>
                <option value="tiktok">TikTok</option>
                <option value="twitter">Twitter/X</option>
                <option value="youtube">YouTube</option>
                <option value="facebook">Facebook</option>
              </select>
            </div>

            {/* Username */}
            <div className="form-group">
              <label>Username *</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                required
              />
            </div>

            {/* Full Name */}
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
              />
            </div>

            {/* Followers */}
            <div className="form-group">
              <label>Followers</label>
              <input
                type="number"
                name="followerCount"
                value={formData.followerCount}
                onChange={handleInputChange}
              />
            </div>

            {/* Following */}
            <div className="form-group">
              <label>Following</label>
              <input
                type="number"
                name="followingCount"
                value={formData.followingCount}
                onChange={handleInputChange}
              />
            </div>

            {/* Posts */}
            <div className="form-group">
              <label>Posts</label>
              <input
                type="number"
                name="postCount"
                value={formData.postCount}
                onChange={handleInputChange}
              />
            </div>

            {/* Profile Image URL */}
            <div className="form-group full-width">
              <label>Profile Image URL</label>
              <input
                type="url"
                name="profileImageUrl"
                value={formData.profileImageUrl}
                onChange={handleInputChange}
              />
            </div>

            {/* Bio */}
            <div className="form-group full-width">
              <label>Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleInputChange}
                rows={4}
              />
            </div>

            {/* External URL */}
            <div className="form-group full-width">
              <label>External URL</label>
              <input
                type="url"
                name="externalUrl"
                value={formData.externalUrl}
                onChange={handleInputChange}
              />
            </div>

            {/* Verified Checkbox */}
            <div className="form-group checkbox-group">
              <label>
                <input
                  type="checkbox"
                  name="isVerified"
                  checked={formData.isVerified}
                  onChange={handleInputChange}
                />
                Verified Account
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="form-actions">
            <button type="button" onClick={() => {
              setScrapedData(null);
              setFormData({
                username: '',
                fullName: '',
                bio: '',
                followerCount: '',
                followingCount: '',
                postCount: '',
                isVerified: false,
                profileImageUrl: '',
                platform: '',
                externalUrl: '',
              });
            }} className="cancel-button">
              Cancel
            </button>
            <button type="submit" className="submit-button">
              💾 Save Influencer
            </button>
          </div>
        </form>
      )}

      {/* Manual Entry Option */}
      {!scrapedData && !formData.username && (
        <div className="manual-entry">
          <p>Or <button onClick={() => setFormData({ ...formData, platform: 'instagram' })}>enter information manually</button></p>
        </div>
      )}
    </div>
  );
}
