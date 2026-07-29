import { memoryDatabase, type Client, type AnalyticsData } from './memoryDatabase';

// Types for compatibility
export type { Client, AnalyticsData };

export type Profile = {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  company: string | null;
  role: string;
  avatar_url: string | null;
};

// Demo data for charts and analytics
const DEMO_CLIENTS = [
  {
    id: 'demo-client-1',
    name: 'TechCorp Solutions',
    email: 'contact@techcorp.com',
    company: 'TechCorp Solutions',
    status: 'active' as const,
    created_at: '2024-01-15T00:00:00Z',
    user_id: 'admin-123',
    phone: '+1 (555) 123-4567',
    website: 'https://techcorp.com',
    notes: 'Premium client with high engagement'
  },
  {
    id: 'demo-client-2',
    name: 'GrowthCo Marketing',
    email: 'hello@growthco.com',
    company: 'GrowthCo Marketing',
    status: 'active' as const,
    created_at: '2024-02-01T00:00:00Z',
    user_id: 'admin-123',
    phone: '+1 (555) 987-6543',
    website: 'https://growthco.com',
    notes: 'Fast-growing startup, very responsive'
  },
  {
    id: 'demo-client-3',
    name: 'LocalBiz Services',
    email: 'team@localbiz.com',
    company: 'LocalBiz Services',
    status: 'active' as const,
    created_at: '2024-03-01T00:00:00Z',
    user_id: 'admin-123',
    phone: '+1 (555) 456-7890',
    website: 'https://localbiz.com',
    notes: 'Local business, steady growth'
  },
  {
    id: 'demo-client-4',
    name: 'StartupX App',
    email: 'founders@startupx.app',
    company: 'StartupX App',
    status: 'active' as const,
    created_at: '2024-04-01T00:00:00Z',
    user_id: 'admin-123',
    phone: '+1 (555) 321-0987',
    website: 'https://startupx.app',
    notes: 'Mobile app startup, high potential'
  }
];

// Client Management
export async function getClients(): Promise<Client[]> {
  const { data } = await memoryDatabase.clients.getAll('admin-123');
  return data || DEMO_CLIENTS;
}

export async function createClient(client: Omit<Client, 'id' | 'created_at' | 'user_id' | 'status'>): Promise<Client> {
  const { data, error } = await memoryDatabase.clients.create({
    ...client,
    user_id: 'admin-123',
    status: 'active'
  });

  if (error || !data) {
    throw new Error('Failed to create client');
  }

  return data[0];
}

// Analytics Data
export async function getAnalyticsData(clientId?: string, days = 30): Promise<any[]> {
  // Generate demo analytics data
  const now = Date.now();
  const data = [];

  for (let i = 0; i < days; i++) {
    const date = new Date(now - i * 24 * 60 * 60 * 1000);
    data.push({
      id: `analytics-${i}`,
      date: date.toISOString().split('T')[0],
      metric_type: 'revenue',
      value: Math.floor(Math.random() * 5000) + 1000,
      client_id: clientId || 'demo-client-1',
      clients: { name: 'Demo Client', domain: 'demo.com' }
    });
  }

  return data;
}

// Dashboard Statistics
export async function getDashboardStats() {
  return {
    totalClients: 4,
    totalRevenue: 142650,
    totalPageviews: 156780,
    totalConversions: 3450,
    conversionRate: '2.20'
  };
}

// Chart Data Functions
export async function getRevenueChartData(days = 30) {
  const data = [];
  const now = Date.now();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now - i * 24 * 60 * 60 * 1000);
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      revenue: Math.floor(Math.random() * 8000) + 2000
    });
  }

  return data;
}

export async function getUsersChartData(days = 30) {
  const data = [];
  const now = Date.now();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now - i * 24 * 60 * 60 * 1000);
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      users: Math.floor(Math.random() * 500) + 200
    });
  }

  return data;
}

export async function getTrafficSourcesData() {
  return [
    { name: 'Organic Search', value: 45, color: '#8b5cf6' },
    { name: 'Direct', value: 30, color: '#06b6d4' },
    { name: 'Social Media', value: 15, color: '#10b981' },
    { name: 'Paid Ads', value: 10, color: '#f59e0b' }
  ];
}

export async function getTopPagesData() {
  return [
    { page: '/', views: 12500, bounce_rate: 32.5, time_on_page: '2:34' },
    { page: '/products', views: 8200, bounce_rate: 28.1, time_on_page: '3:45' },
    { page: '/about', views: 5100, bounce_rate: 35.8, time_on_page: '1:52' },
    { page: '/contact', views: 3200, bounce_rate: 22.4, time_on_page: '2:18' },
    { page: '/blog', views: 2800, bounce_rate: 45.2, time_on_page: '4:12' }
  ];
}

export async function getRealTimeData() {
  const now = new Date();
  const data: Array<{ time: string; visitors: number }> = [];
  
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 1000);
    data.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      visitors: Math.floor(Math.random() * 50) + 20
    });
  }
  
  return data;
}

// Profile Management
export async function updateProfile(updates: Partial<Profile>): Promise<Profile> {
  // In memory mode, just return the updated profile
  // In a real app, this would update the user's profile in memory storage
  return {
    id: 'admin-123',
    email: 'admin@flowanalytics.com',
    first_name: 'Admin',
    last_name: 'User',
    company: 'Flow Analytics',
    role: 'admin',
    avatar_url: null,
    ...updates
  };
}

