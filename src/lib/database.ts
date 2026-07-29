import { supabase } from './supabase';
import type { Database } from './supabase';

export type Client = Database['public']['Tables']['clients']['Row'];
export type AnalyticsData = Database['public']['Tables']['analytics_data']['Row'];
export type Profile = Database['public']['Tables']['profiles']['Row'];

// Demo mode detection
const isDemoMode = !import.meta.env.VITE_SUPABASE_URL || 
  import.meta.env.VITE_SUPABASE_URL === 'your_supabase_project_url' ||
  import.meta.env.VITE_SUPABASE_URL.includes('your-project');

// Demo data
const DEMO_CLIENTS = [
  {
    id: 'demo-client-1',
    name: 'TechCorp Solutions',
    domain: 'techcorp.com',
    industry: 'Technology',
    monthly_budget: 50000,
    status: 'active',
    created_at: '2024-01-15T00:00:00Z',
    updated_at: '2024-01-15T00:00:00Z',
    agency_id: 'demo-user-123'
  },
  {
    id: 'demo-client-2',
    name: 'GrowthCo Marketing',
    domain: 'growthco.io',
    industry: 'SaaS',
    monthly_budget: 25000,
    status: 'active',
    created_at: '2024-02-01T00:00:00Z',
    updated_at: '2024-02-01T00:00:00Z',
    agency_id: 'demo-user-123'
  },
  {
    id: 'demo-client-3',
    name: 'LocalBiz Services',
    domain: 'localbiz.com',
    industry: 'Services',
    monthly_budget: 10000,
    status: 'active',
    created_at: '2024-03-01T00:00:00Z',
    updated_at: '2024-03-01T00:00:00Z',
    agency_id: 'demo-user-123'
  },
  {
    id: 'demo-client-4',
    name: 'StartupX App',
    domain: 'startupx.app',
    industry: 'Mobile App',
    monthly_budget: 15000,
    status: 'active',
    created_at: '2024-04-01T00:00:00Z',
    updated_at: '2024-04-01T00:00:00Z',
    agency_id: 'demo-user-123'
  }
];

// Client Management
export async function getClients() {
  if (isDemoMode) {
    // Return demo clients data
    return DEMO_CLIENTS;
  }

  const { data, error } = await supabase
    .from('clients')
    .select('*')
    .eq('status', 'active')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching clients:', error);
    // Fallback to demo data if Supabase fails
    return DEMO_CLIENTS;
  }

  return data || [];
}

export async function createClient(client: Omit<Client, 'id' | 'created_at' | 'updated_at' | 'agency_id' | 'status'>) {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('User not authenticated');
  }

  const { data, error } = await supabase
    .from('clients')
    .insert({
      ...client,
      agency_id: user.id,
      status: 'active'
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating client:', error);
    throw error;
  }

  return data;
}

// Analytics Data
export async function getAnalyticsData(clientId?: string, days = 30) {
  let query = supabase
    .from('analytics_data')
    .select(`
      *,
      clients!inner(name, domain)
    `)
    .gte('date', new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
    .order('date', { ascending: true });

  if (clientId) {
    query = query.eq('client_id', clientId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching analytics data:', error);
    throw error;
  }

  return data || [];
}

// Dashboard Statistics
export async function getDashboardStats() {
  if (isDemoMode) {
    // Return realistic demo data
    return {
      totalClients: 4,
      totalRevenue: 142650,
      totalPageviews: 156780,
      totalConversions: 3450,
      conversionRate: '2.20'
    };
  }

  try {
    // Get total clients count
    const { count: clientsCount } = await supabase
      .from('clients')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'active');

    // Get total revenue (last 30 days)
    const { data: revenueData } = await supabase
      .from('analytics_data')
      .select('value')
      .eq('metric_type', 'revenue')
      .gte('date', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);

    const totalRevenue = revenueData?.reduce((sum, item) => sum + Number(item.value), 0) || 0;

    // Get total pageviews (last 30 days)
    const { data: pageviewsData } = await supabase
      .from('analytics_data')
      .select('value')
      .eq('metric_type', 'pageviews')
      .gte('date', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);

    const totalPageviews = pageviewsData?.reduce((sum, item) => sum + Number(item.value), 0) || 0;

    // Get total conversions (last 30 days)
    const { data: conversionsData } = await supabase
      .from('analytics_data')
      .select('value')
      .eq('metric_type', 'conversions')
      .gte('date', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);

    const totalConversions = conversionsData?.reduce((sum, item) => sum + Number(item.value), 0) || 0;

    return {
      totalClients: clientsCount || 0,
      totalRevenue: Math.round(totalRevenue),
      totalPageviews: totalPageviews,
      totalConversions: totalConversions,
      conversionRate: totalPageviews > 0 ? ((totalConversions / totalPageviews) * 100).toFixed(2) : '0.00'
    };
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    // Fallback to demo data
    return {
      totalClients: 4,
      totalRevenue: 142650,
      totalPageviews: 156780,
      totalConversions: 3450,
      conversionRate: '2.20'
    };
  }
}

// Chart Data Functions
export async function getRevenueChartData(days = 30) {
  const { data, error } = await supabase
    .from('analytics_data')
    .select('date, value, clients!inner(name)')
    .eq('metric_type', 'revenue')
    .gte('date', new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
    .order('date', { ascending: true });

  if (error) {
    console.error('Error fetching revenue chart data:', error);
    return [];
  }

  // Group by date and sum revenue
  const groupedData = data?.reduce((acc: any, item) => {
    const date = item.date;
    if (!acc[date]) {
      acc[date] = { date, revenue: 0 };
    }
    acc[date].revenue += Number(item.value);
    return acc;
  }, {});

  return Object.values(groupedData || {}).map((item: any) => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    revenue: Math.round(item.revenue)
  }));
}

export async function getUsersChartData(days = 30) {
  const { data, error } = await supabase
    .from('analytics_data')
    .select('date, value')
    .eq('metric_type', 'sessions')
    .gte('date', new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0])
    .order('date', { ascending: true });

  if (error) {
    console.error('Error fetching users chart data:', error);
    return [];
  }

  // Group by date and sum sessions
  const groupedData = data?.reduce((acc: any, item) => {
    const date = item.date;
    if (!acc[date]) {
      acc[date] = { date, users: 0 };
    }
    acc[date].users += Number(item.value);
    return acc;
  }, {});

  return Object.values(groupedData || {}).map((item: any) => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    users: Math.round(item.users)
  }));
}

export async function getTrafficSourcesData() {
  // For demo purposes, we'll return static data
  // In a real app, this would come from actual traffic source data
  return [
    { name: 'Organic Search', value: 45, color: '#8b5cf6' },
    { name: 'Direct', value: 30, color: '#06b6d4' },
    { name: 'Social Media', value: 15, color: '#10b981' },
    { name: 'Paid Ads', value: 10, color: '#f59e0b' }
  ];
}

export async function getTopPagesData() {
  // For demo purposes, we'll return static data
  // In a real app, this would come from actual page analytics
  return [
    { page: '/', views: 12500, bounce_rate: 32.5, time_on_page: '2:34' },
    { page: '/products', views: 8200, bounce_rate: 28.1, time_on_page: '3:45' },
    { page: '/about', views: 5100, bounce_rate: 35.8, time_on_page: '1:52' },
    { page: '/contact', views: 3200, bounce_rate: 22.4, time_on_page: '2:18' },
    { page: '/blog', views: 2800, bounce_rate: 45.2, time_on_page: '4:12' }
  ];
}

export async function getRealTimeData() {
  // Simulate real-time data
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
export async function updateProfile(updates: Partial<Profile>) {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) {
    throw new Error('User not authenticated');
  }

  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', user.id)
    .select()
    .single();

  if (error) {
    console.error('Error updating profile:', error);
    throw error;
  }

  return data;
}