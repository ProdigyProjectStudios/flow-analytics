// Memory-based database service to replace Supabase
interface Client {
  id: string
  name: string
  email: string
  company: string
  status: 'active' | 'inactive' | 'pending'
  created_at: string
  user_id: string
  phone?: string
  website?: string
  notes?: string
}

interface AnalyticsData {
  id: string
  user_id: string
  metric_name: string
  metric_value: number
  timestamp: string
  metadata?: any
}

interface Subscription {
  id: string
  user_id: string
  plan_name: string
  status: string
  current_period_start: string
  current_period_end: string
  stripe_customer_id?: string
  stripe_subscription_id?: string
  stripe_price_id?: string
  trial_end?: string | null
  created_at: string
  updated_at: string
}

interface BillingHistory {
  id: string
  user_id: string
  amount: number
  currency: string
  status: string
  description: string
  stripe_invoice_id?: string
  billing_period_start?: string | null
  billing_period_end?: string | null
  created_at: string
}

// In-memory storage
let memoryClients: Client[] = []
let memoryAnalyticsData: AnalyticsData[] = []
let memorySubscriptions: Subscription[] = []
let memoryBillingHistory: BillingHistory[] = []

// Generate proper UUIDs for demo users
const generateUUID = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

export const DEMO_USER_ID = '550e8400-e29b-41d4-a716-446655440000'; // Valid UUID format

// Generate demo data
function generateDemoData() {
  // Demo clients
  memoryClients = [
    {
      id: 'client-1',
      name: 'TechCorp Solutions',
      email: 'contact@techcorp.com',
      company: 'TechCorp Solutions',
      status: 'active',
      created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
      user_id: DEMO_USER_ID,
      phone: '+1 (555) 123-4567',
      website: 'https://techcorp.com',
      notes: 'Premium client with high engagement'
    },
    {
      id: 'client-2',
      name: 'GrowthCo Agency',
      email: 'hello@growthco.com',
      company: 'GrowthCo Agency',
      status: 'active',
      created_at: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      user_id: DEMO_USER_ID,
      phone: '+1 (555) 987-6543',
      website: 'https://growthco.com',
      notes: 'Fast-growing startup, very responsive'
    },
    {
      id: 'client-3',
      name: 'InnovateLab',
      email: 'team@innovatelab.io',
      company: 'InnovateLab',
      status: 'pending',
      created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      user_id: DEMO_USER_ID,
      phone: '+1 (555) 456-7890',
      website: 'https://innovatelab.io',
      notes: 'New client, onboarding in progress'
    }
  ]

  // Demo analytics data
  const now = Date.now()
  for (let i = 0; i < 30; i++) {
    const date = new Date(now - i * 24 * 60 * 60 * 1000)

    memoryAnalyticsData.push(
      {
        id: `analytics-${i}-1`,
        user_id: DEMO_USER_ID,
        metric_name: 'page_views',
        metric_value: Math.floor(Math.random() * 1000) + 500,
        timestamp: date.toISOString(),
        metadata: { source: 'website' }
      },
      {
        id: `analytics-${i}-2`,
        user_id: DEMO_USER_ID,
        metric_name: 'conversions',
        metric_value: Math.floor(Math.random() * 50) + 10,
        timestamp: date.toISOString(),
        metadata: { source: 'landing_page' }
      },
      {
        id: `analytics-${i}-3`,
        user_id: DEMO_USER_ID,
        metric_name: 'revenue',
        metric_value: Math.floor(Math.random() * 5000) + 1000,
        timestamp: date.toISOString(),
        metadata: { currency: 'USD' }
      }
    )
  }

  // Demo subscriptions
  memorySubscriptions = [
    {
      id: 'sub-1',
      user_id: DEMO_USER_ID,
      plan_name: 'pro',
      status: 'active',
      current_period_start: new Date(now - 15 * 24 * 60 * 60 * 1000).toISOString(),
      current_period_end: new Date(now + 15 * 24 * 60 * 60 * 1000).toISOString(),
      stripe_customer_id: 'cus_demo123',
      stripe_subscription_id: 'sub_demo123',
      stripe_price_id: 'price_pro_monthly',
      trial_end: null,
      created_at: new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString(),
      updated_at: new Date().toISOString()
    }
  ]

  // Demo billing history
  memoryBillingHistory = [
    {
      id: 'bill-1',
      user_id: DEMO_USER_ID,
      amount: 49.99,
      currency: 'USD',
      status: 'succeeded',
      description: 'Pro Plan - Monthly',
      stripe_invoice_id: 'in_demo123',
      billing_period_start: new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString(),
      billing_period_end: new Date().toISOString(),
      created_at: new Date().toISOString()
    }
  ]
}

// Initialize demo data
generateDemoData()

// Database operations
export const memoryDatabase = {
  // Clients operations
  clients: {
    async getAll(userId: string): Promise<{ data: Client[] | null; error: any }> {
      try {
        const data = memoryClients.filter(client => client.user_id === userId)
        return { data, error: null }
      } catch (error) {
        return { data: null, error }
      }
    },

    async create(client: Omit<Client, 'id' | 'created_at'>): Promise<{ data: Client[] | null; error: any }> {
      try {
        const newClient: Client = {
          ...client,
          id: `client-${Date.now()}`,
          created_at: new Date().toISOString()
        }
        memoryClients.push(newClient)
        return { data: [newClient], error: null }
      } catch (error) {
        return { data: null, error }
      }
    },

    async update(id: string, updates: Partial<Client>): Promise<{ data: Client[] | null; error: any }> {
      try {
        const index = memoryClients.findIndex(client => client.id === id)
        if (index === -1) {
          return { data: null, error: { message: 'Client not found' } }
        }
        memoryClients[index] = { ...memoryClients[index], ...updates }
        return { data: [memoryClients[index]], error: null }
      } catch (error) {
        return { data: null, error }
      }
    },

    async delete(id: string): Promise<{ error: any }> {
      try {
        const index = memoryClients.findIndex(client => client.id === id)
        if (index === -1) {
          return { error: { message: 'Client not found' } }
        }
        memoryClients.splice(index, 1)
        return { error: null }
      } catch (error) {
        return { error }
      }
    }
  },

  // Analytics data operations
  analytics: {
    async insert(data: Omit<AnalyticsData, 'id'>): Promise<{ error: any }> {
      try {
        const newData: AnalyticsData = {
          ...data,
          id: `analytics-${Date.now()}`
        }
        memoryAnalyticsData.push(newData)
        return { error: null }
      } catch (error) {
        return { error }
      }
    },

    async getByUser(userId: string, metricName?: string): Promise<{ data: AnalyticsData[] | null; error: any }> {
      try {
        let data = memoryAnalyticsData.filter(item => item.user_id === userId)
        if (metricName) {
          data = data.filter(item => item.metric_name === metricName)
        }
        return { data, error: null }
      } catch (error) {
        return { data: null, error }
      }
    }
  },

  // Subscriptions operations
  subscriptions: {
    async upsert(subscription: Omit<Subscription, 'id' | 'created_at' | 'updated_at'>): Promise<{ error: any }> {
      try {
        const existingIndex = memorySubscriptions.findIndex(
          sub => sub.stripe_subscription_id === subscription.stripe_subscription_id
        )

        if (existingIndex >= 0) {
          memorySubscriptions[existingIndex] = {
            ...memorySubscriptions[existingIndex],
            ...subscription,
            updated_at: new Date().toISOString()
          }
        } else {
          const newSubscription: Subscription = {
            ...subscription,
            id: `sub-${Date.now()}`,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
          memorySubscriptions.push(newSubscription)
        }
        return { error: null }
      } catch (error) {
        return { error }
      }
    },

    async getByUser(userId: string): Promise<{ data: Subscription[] | null; error: any }> {
      try {
        const data = memorySubscriptions.filter(sub => sub.user_id === userId)
        return { data, error: null }
      } catch (error) {
        return { data: null, error }
      }
    }
  },

  // Billing history operations
  billing: {
    async insert(billing: Omit<BillingHistory, 'id' | 'created_at'>): Promise<{ error: any }> {
      try {
        const newBilling: BillingHistory = {
          ...billing,
          id: `bill-${Date.now()}`,
          created_at: new Date().toISOString()
        }
        memoryBillingHistory.push(newBilling)
        return { error: null }
      } catch (error) {
        return { error }
      }
    },

    async getByUser(userId: string): Promise<{ data: BillingHistory[] | null; error: any }> {
      try {
        const data = memoryBillingHistory.filter(bill => bill.user_id === userId)
        return { data, error: null }
      } catch (error) {
        return { data: null, error }
      }
    }
  }
}

// Helper function to check if we're in demo mode
export const isDemoMode = true

// Export types for use in other files
export type { Client, AnalyticsData, Subscription, BillingHistory }