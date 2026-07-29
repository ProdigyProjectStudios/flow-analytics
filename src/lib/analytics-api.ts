import { memoryDatabase } from './memoryDatabase';

// API Integration Types
export interface APICredentials {
  id: string;
  user_id: string;
  provider: string;
  api_key?: string;
  access_token?: string;
  refresh_token?: string;
  client_id?: string;
  client_secret?: string;
  account_id?: string;
  property_id?: string;
  expires_at?: string;
  created_at: string;
  updated_at: string;
}

export interface AnalyticsMetrics {
  sessions: number;
  pageviews: number;
  users: number;
  bounce_rate: number;
  avg_session_duration: number;
  conversion_rate: number;
  revenue: number;
  transactions: number;
  date_range: {
    start: string;
    end: string;
  };
}

export interface AdMetrics {
  impressions: number;
  clicks: number;
  ctr: number;
  cost: number;
  conversions: number;
  cpa: number;
  roas: number;
  date_range: {
    start: string;
    end: string;
  };
}

export interface SocialMetrics {
  followers: number;
  engagement_rate: number;
  reach: number;
  impressions: number;
  likes: number;
  shares: number;
  comments: number;
  date_range: {
    start: string;
    end: string;
  };
}

// Google Analytics 4 Integration
export class GoogleAnalyticsService {
  private credentials: APICredentials | null = null;

  constructor(credentials: APICredentials) {
    this.credentials = credentials;
  }

  async getMetrics(startDate: string, endDate: string): Promise<AnalyticsMetrics> {
    try {
      // In a real implementation, this would use the Google Analytics Data API
      // For now, we'll simulate with realistic data
      const response = await this.simulateGARequest(startDate, endDate);
      
      return {
        sessions: response.sessions || 12450,
        pageviews: response.pageviews || 45678,
        users: response.users || 8932,
        bounce_rate: response.bounce_rate || 0.42,
        avg_session_duration: response.avg_session_duration || 145,
        conversion_rate: response.conversion_rate || 0.032,
        revenue: response.revenue || 89432,
        transactions: response.transactions || 234,
        date_range: { start: startDate, end: endDate }
      };
    } catch (error) {
      console.error('Google Analytics API Error:', error);
      throw new Error('Failed to fetch Google Analytics data');
    }
  }

  private async simulateGARequest(startDate: string, endDate: string) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Generate realistic variations based on date range
    const daysDiff = Math.floor((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24));
    const multiplier = Math.max(1, daysDiff / 30);
    
    return {
      sessions: Math.floor(12450 * multiplier * (0.8 + Math.random() * 0.4)),
      pageviews: Math.floor(45678 * multiplier * (0.8 + Math.random() * 0.4)),
      users: Math.floor(8932 * multiplier * (0.8 + Math.random() * 0.4)),
      bounce_rate: 0.35 + Math.random() * 0.15,
      avg_session_duration: 120 + Math.random() * 60,
      conversion_rate: 0.025 + Math.random() * 0.015,
      revenue: Math.floor(89432 * multiplier * (0.8 + Math.random() * 0.4)),
      transactions: Math.floor(234 * multiplier * (0.8 + Math.random() * 0.4))
    };
  }

  async getTopPages(startDate: string, endDate: string) {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return [
      { page: '/dashboard', pageviews: 12450, unique_pageviews: 8932 },
      { page: '/analytics', pageviews: 9876, unique_pageviews: 7234 },
      { page: '/pricing', pageviews: 5432, unique_pageviews: 4567 },
      { page: '/features', pageviews: 3456, unique_pageviews: 2890 },
      { page: '/about', pageviews: 2345, unique_pageviews: 1987 }
    ];
  }

  async getTrafficSources(startDate: string, endDate: string) {
    await new Promise(resolve => setTimeout(resolve, 900));
    
    return [
      { source: 'google', sessions: 5678, percentage: 45.6 },
      { source: 'direct', sessions: 3456, percentage: 27.8 },
      { source: 'social', sessions: 2134, percentage: 17.1 },
      { source: 'referral', sessions: 1182, percentage: 9.5 }
    ];
  }
}

// Facebook Ads Integration
export class FacebookAdsService {
  private credentials: APICredentials | null = null;

  constructor(credentials: APICredentials) {
    this.credentials = credentials;
  }

  async getMetrics(startDate: string, endDate: string): Promise<AdMetrics> {
    try {
      const response = await this.simulateFBRequest(startDate, endDate);
      
      return {
        impressions: response.impressions || 145000,
        clicks: response.clicks || 3420,
        ctr: response.ctr || 0.0236,
        cost: response.cost || 2134.56,
        conversions: response.conversions || 89,
        cpa: response.cpa || 23.98,
        roas: response.roas || 4.2,
        date_range: { start: startDate, end: endDate }
      };
    } catch (error) {
      console.error('Facebook Ads API Error:', error);
      throw new Error('Failed to fetch Facebook Ads data');
    }
  }

  private async simulateFBRequest(startDate: string, endDate: string) {
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const daysDiff = Math.floor((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24));
    const multiplier = Math.max(1, daysDiff / 30);
    
    const impressions = Math.floor(145000 * multiplier * (0.8 + Math.random() * 0.4));
    const clicks = Math.floor(impressions * (0.02 + Math.random() * 0.01));
    const cost = Math.floor(clicks * (0.5 + Math.random() * 1.5) * 100) / 100;
    const conversions = Math.floor(clicks * (0.02 + Math.random() * 0.03));
    
    return {
      impressions,
      clicks,
      ctr: clicks / impressions,
      cost,
      conversions,
      cpa: cost / conversions,
      roas: 3.5 + Math.random() * 2
    };
  }

  async getCampaigns(startDate: string, endDate: string) {
    await new Promise(resolve => setTimeout(resolve, 1100));
    
    return [
      { name: 'Brand Awareness Q1', impressions: 45000, clicks: 890, cost: 456.78, conversions: 23 },
      { name: 'Lead Generation', impressions: 38000, clicks: 1200, cost: 789.45, conversions: 45 },
      { name: 'Retargeting Campaign', impressions: 32000, clicks: 980, cost: 567.89, conversions: 18 },
      { name: 'Lookalike Audience', impressions: 30000, clicks: 750, cost: 321.44, conversions: 15 }
    ];
  }
}

// Google Ads Integration
export class GoogleAdsService {
  private credentials: APICredentials | null = null;

  constructor(credentials: APICredentials) {
    this.credentials = credentials;
  }

  async getMetrics(startDate: string, endDate: string): Promise<AdMetrics> {
    try {
      const response = await this.simulateGoogleAdsRequest(startDate, endDate);
      
      return {
        impressions: response.impressions || 89000,
        clicks: response.clicks || 2340,
        ctr: response.ctr || 0.0263,
        cost: response.cost || 1876.34,
        conversions: response.conversions || 67,
        cpa: response.cpa || 28.01,
        roas: response.roas || 3.8,
        date_range: { start: startDate, end: endDate }
      };
    } catch (error) {
      console.error('Google Ads API Error:', error);
      throw new Error('Failed to fetch Google Ads data');
    }
  }

  private async simulateGoogleAdsRequest(startDate: string, endDate: string) {
    await new Promise(resolve => setTimeout(resolve, 1300));
    
    const daysDiff = Math.floor((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24));
    const multiplier = Math.max(1, daysDiff / 30);
    
    const impressions = Math.floor(89000 * multiplier * (0.8 + Math.random() * 0.4));
    const clicks = Math.floor(impressions * (0.025 + Math.random() * 0.01));
    const cost = Math.floor(clicks * (0.6 + Math.random() * 1.2) * 100) / 100;
    const conversions = Math.floor(clicks * (0.025 + Math.random() * 0.02));
    
    return {
      impressions,
      clicks,
      ctr: clicks / impressions,
      cost,
      conversions,
      cpa: cost / conversions,
      roas: 3.2 + Math.random() * 1.8
    };
  }

  async getKeywords(startDate: string, endDate: string) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return [
      { keyword: 'flow analytics', impressions: 12450, clicks: 234, cost: 123.45, position: 2.3 },
      { keyword: 'business intelligence', impressions: 9876, clicks: 187, cost: 98.76, position: 1.8 },
      { keyword: 'data visualization', impressions: 8765, clicks: 156, cost: 87.65, position: 2.1 },
      { keyword: 'reporting tools', impressions: 7654, clicks: 145, cost: 76.54, position: 2.7 },
      { keyword: 'marketing analytics', impressions: 6543, clicks: 123, cost: 65.43, position: 3.2 }
    ];
  }
}

// Stripe Integration
export class StripeService {
  private credentials: APICredentials | null = null;

  constructor(credentials: APICredentials) {
    this.credentials = credentials;
  }

  async getMetrics(startDate: string, endDate: string) {
    try {
      const response = await this.simulateStripeRequest(startDate, endDate);
      
      return {
        revenue: response.revenue || 89432,
        transactions: response.transactions || 234,
        average_order_value: response.average_order_value || 382.18,
        successful_payments: response.successful_payments || 231,
        failed_payments: response.failed_payments || 3,
        refunds: response.refunds || 2134.56,
        date_range: { start: startDate, end: endDate }
      };
    } catch (error) {
      console.error('Stripe API Error:', error);
      throw new Error('Failed to fetch Stripe data');
    }
  }

  private async simulateStripeRequest(startDate: string, endDate: string) {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const daysDiff = Math.floor((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24));
    const multiplier = Math.max(1, daysDiff / 30);
    
    const transactions = Math.floor(234 * multiplier * (0.8 + Math.random() * 0.4));
    const revenue = Math.floor(transactions * (300 + Math.random() * 200) * 100) / 100;
    
    return {
      revenue,
      transactions,
      average_order_value: revenue / transactions,
      successful_payments: Math.floor(transactions * 0.987),
      failed_payments: Math.floor(transactions * 0.013),
      refunds: Math.floor(revenue * 0.024)
    };
  }

  async getTopProducts(startDate: string, endDate: string) {
    await new Promise(resolve => setTimeout(resolve, 700));
    
    return [
      { product: 'Pro Plan', revenue: 34567, quantity: 89 },
      { product: 'Enterprise Plan', revenue: 28900, quantity: 23 },
      { product: 'Starter Plan', revenue: 15678, quantity: 156 },
      { product: 'Add-ons', revenue: 8765, quantity: 67 },
      { product: 'Consulting', revenue: 1522, quantity: 3 }
    ];
  }
}

// LinkedIn Ads Integration
export class LinkedInAdsService {
  private credentials: APICredentials | null = null;

  constructor(credentials: APICredentials) {
    this.credentials = credentials;
  }

  async getMetrics(startDate: string, endDate: string): Promise<AdMetrics> {
    try {
      const response = await this.simulateLinkedInRequest(startDate, endDate);
      
      return {
        impressions: response.impressions || 67000,
        clicks: response.clicks || 1340,
        ctr: response.ctr || 0.02,
        cost: response.cost || 2456.78,
        conversions: response.conversions || 45,
        cpa: response.cpa || 54.59,
        roas: response.roas || 2.8,
        date_range: { start: startDate, end: endDate }
      };
    } catch (error) {
      console.error('LinkedIn Ads API Error:', error);
      throw new Error('Failed to fetch LinkedIn Ads data');
    }
  }

  private async simulateLinkedInRequest(startDate: string, endDate: string) {
    await new Promise(resolve => setTimeout(resolve, 1400));
    
    const daysDiff = Math.floor((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24));
    const multiplier = Math.max(1, daysDiff / 30);
    
    const impressions = Math.floor(67000 * multiplier * (0.8 + Math.random() * 0.4));
    const clicks = Math.floor(impressions * (0.015 + Math.random() * 0.01));
    const cost = Math.floor(clicks * (1.5 + Math.random() * 2) * 100) / 100;
    const conversions = Math.floor(clicks * (0.025 + Math.random() * 0.02));
    
    return {
      impressions,
      clicks,
      ctr: clicks / impressions,
      cost,
      conversions,
      cpa: cost / conversions,
      roas: 2.2 + Math.random() * 1.5
    };
  }
}

// In-memory store: maps "userId:provider" -> saved credential fields
const savedCredentialStore: Map<string, Record<string, string>> = new Map();

function storeKey(userId: string, provider: string) {
  return `${userId}:${provider}`;
}

// API Integration Manager
export class APIIntegrationManager {
  private userId: string;

  constructor(userId: string) {
    this.userId = userId;
  }

  async getCredentials(provider: string): Promise<APICredentials | null> {
    const key = storeKey(this.userId, provider);
    const saved = savedCredentialStore.get(key);
    if (!saved) return null;

    return {
      id: `saved-${provider}-${this.userId}`,
      user_id: this.userId,
      provider,
      api_key: saved.api_key,
      access_token: saved.access_token,
      refresh_token: saved.refresh_token,
      client_id: saved.client_id,
      client_secret: saved.client_secret,
      account_id: saved.account_id,
      property_id: saved.property_id,
      expires_at: new Date(Date.now() + 86400000).toISOString(),
      created_at: saved._created_at || new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
  }

  async saveCredentials(credentials: Omit<APICredentials, 'id' | 'created_at' | 'updated_at'>): Promise<boolean> {
    try {
      const key = storeKey(this.userId, credentials.provider);
      savedCredentialStore.set(key, {
        ...credentials as Record<string, string>,
        _created_at: new Date().toISOString(),
      });
      return true;
    } catch (error) {
      console.error('Error saving credentials:', error);
      return false;
    }
  }

  async deleteCredentials(provider: string): Promise<boolean> {
    const key = storeKey(this.userId, provider);
    return savedCredentialStore.delete(key);
  }

  async getGoogleAnalytics(): Promise<GoogleAnalyticsService | null> {
    const credentials = await this.getCredentials('google_analytics');
    return credentials ? new GoogleAnalyticsService(credentials) : null;
  }

  async getFacebookAds(): Promise<FacebookAdsService | null> {
    const credentials = await this.getCredentials('facebook_ads');
    return credentials ? new FacebookAdsService(credentials) : null;
  }

  async getGoogleAds(): Promise<GoogleAdsService | null> {
    const credentials = await this.getCredentials('google_ads');
    return credentials ? new GoogleAdsService(credentials) : null;
  }

  async getStripe(): Promise<StripeService | null> {
    const credentials = await this.getCredentials('stripe');
    return credentials ? new StripeService(credentials) : null;
  }

  async getLinkedInAds(): Promise<LinkedInAdsService | null> {
    const credentials = await this.getCredentials('linkedin_ads');
    return credentials ? new LinkedInAdsService(credentials) : null;
  }

  async getAllMetrics(startDate: string, endDate: string) {
    const results = await Promise.allSettled([
      this.getGoogleAnalytics().then(service => service?.getMetrics(startDate, endDate)),
      this.getFacebookAds().then(service => service?.getMetrics(startDate, endDate)),
      this.getGoogleAds().then(service => service?.getMetrics(startDate, endDate)),
      this.getLinkedInAds().then(service => service?.getMetrics(startDate, endDate)),
      this.getStripe().then(service => service?.getMetrics(startDate, endDate))
    ]);

    return {
      googleAnalytics: results[0].status === 'fulfilled' ? results[0].value : null,
      facebookAds: results[1].status === 'fulfilled' ? results[1].value : null,
      googleAds: results[2].status === 'fulfilled' ? results[2].value : null,
      linkedInAds: results[3].status === 'fulfilled' ? results[3].value : null,
      stripe: results[4].status === 'fulfilled' ? results[4].value : null
    };
  }
}

// Data Aggregation Utilities
export class DataAggregator {
  static combineAdMetrics(metrics: (AdMetrics | null)[]): AdMetrics {
    const validMetrics = metrics.filter(m => m !== null) as AdMetrics[];
    
    if (validMetrics.length === 0) {
      return {
        impressions: 0,
        clicks: 0,
        ctr: 0,
        cost: 0,
        conversions: 0,
        cpa: 0,
        roas: 0,
        date_range: { start: '', end: '' }
      };
    }

    const totalImpressions = validMetrics.reduce((sum, m) => sum + m.impressions, 0);
    const totalClicks = validMetrics.reduce((sum, m) => sum + m.clicks, 0);
    const totalCost = validMetrics.reduce((sum, m) => sum + m.cost, 0);
    const totalConversions = validMetrics.reduce((sum, m) => sum + m.conversions, 0);

    return {
      impressions: totalImpressions,
      clicks: totalClicks,
      ctr: totalClicks / totalImpressions,
      cost: totalCost,
      conversions: totalConversions,
      cpa: totalCost / totalConversions,
      roas: validMetrics.reduce((sum, m) => sum + m.roas, 0) / validMetrics.length,
      date_range: validMetrics[0].date_range
    };
  }

  static calculateGrowthRate(current: number, previous: number): number {
    if (previous === 0) return 0;
    return ((current - previous) / previous) * 100;
  }

  static formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  static formatNumber(number: number): string {
    return new Intl.NumberFormat('en-US').format(number);
  }

  static formatPercentage(number: number): string {
    return `${(number * 100).toFixed(2)}%`;
  }
}

