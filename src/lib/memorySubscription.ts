import { SUBSCRIPTION_PLANS } from './stripe';

export interface Subscription {
  id: string;
  user_id: string;
  plan_name: string;
  status: string;
  current_period_start: string;
  current_period_end: string;
  stripe_customer_id?: string;
  stripe_subscription_id?: string;
  stripe_price_id?: string;
  trial_end?: string | null;
  created_at: string;
  updated_at: string;
}

// In-memory subscription storage
let memorySubscriptions: Subscription[] = [
  {
    id: 'sub-demo-1',
    user_id: 'admin-123',
    plan_name: 'pro',
    status: 'active',
    current_period_start: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    current_period_end: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
    stripe_customer_id: 'cus_demo123',
    stripe_subscription_id: 'sub_demo123',
    stripe_price_id: 'price_pro_monthly',
    trial_end: null,
    created_at: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'sub-demo-2',
    user_id: 'manager-456',
    plan_name: 'starter',
    status: 'active',
    current_period_start: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    current_period_end: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString(),
    stripe_customer_id: 'cus_demo456',
    stripe_subscription_id: 'sub_demo456',
    stripe_price_id: 'price_starter_monthly',
    trial_end: null,
    created_at: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date().toISOString()
  }
];

// Get user's current subscription
export async function getCurrentSubscription(userId: string): Promise<Subscription | null> {
  const subscription = memorySubscriptions.find(
    sub => sub.user_id === userId && sub.status === 'active'
  );
  return subscription || null;
}

// Get subscription limits based on plan
export async function getSubscriptionLimits(planName: string) {
  const plan = Object.values(SUBSCRIPTION_PLANS).find(p => p.name === planName);
  
  if (!plan) {
    // Default to starter plan limits
    return {
      maxClients: 5,
      maxTeamMembers: 2,
      apiCallsPerMonth: 10000,
      reportsPerMonth: 50
    };
  }

  // Map plan features to limits
  const limits = {
    maxClients: plan.features.includes('Unlimited clients') ? -1 : 
                plan.features.includes('Up to 25 clients') ? 25 :
                plan.features.includes('Up to 10 clients') ? 10 : 5,
    maxTeamMembers: plan.features.includes('Unlimited team members') ? -1 :
                   plan.features.includes('Up to 10 team members') ? 10 :
                   plan.features.includes('Up to 5 team members') ? 5 : 2,
    apiCallsPerMonth: plan.features.includes('Unlimited API calls') ? -1 : 
                     plan.features.includes('100K API calls/month') ? 100000 :
                     plan.features.includes('50K API calls/month') ? 50000 : 10000,
    reportsPerMonth: plan.features.includes('Unlimited reports') ? -1 :
                    plan.features.includes('500 reports/month') ? 500 :
                    plan.features.includes('100 reports/month') ? 100 : 50
  };

  return limits;
}

// Create subscription in memory
export async function createSubscription(subscriptionData: {
  userId: string;
  stripeCustomerId: string;
  stripeSubscriptionId: string;
  stripePriceId: string;
  planName: string;
  status: string;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  trialEnd?: Date | null;
}): Promise<Subscription> {
  const newSubscription: Subscription = {
    id: `sub-${Date.now()}`,
    user_id: subscriptionData.userId,
    plan_name: subscriptionData.planName,
    status: subscriptionData.status,
    current_period_start: subscriptionData.currentPeriodStart.toISOString(),
    current_period_end: subscriptionData.currentPeriodEnd.toISOString(),
    stripe_customer_id: subscriptionData.stripeCustomerId,
    stripe_subscription_id: subscriptionData.stripeSubscriptionId,
    stripe_price_id: subscriptionData.stripePriceId,
    trial_end: subscriptionData.trialEnd?.toISOString() || null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  memorySubscriptions.push(newSubscription);
  return newSubscription;
}

// Update subscription in memory
export async function updateSubscription(
  subscriptionId: string, 
  updates: Partial<Subscription>
): Promise<Subscription | null> {
  const index = memorySubscriptions.findIndex(sub => sub.id === subscriptionId);
  
  if (index === -1) {
    return null;
  }

  memorySubscriptions[index] = {
    ...memorySubscriptions[index],
    ...updates,
    updated_at: new Date().toISOString()
  };

  return memorySubscriptions[index];
}

// Cancel subscription in memory
export async function cancelSubscription(userId: string): Promise<boolean> {
  const index = memorySubscriptions.findIndex(
    sub => sub.user_id === userId && sub.status === 'active'
  );
  
  if (index === -1) {
    return false;
  }

  memorySubscriptions[index] = {
    ...memorySubscriptions[index],
    status: 'canceled',
    updated_at: new Date().toISOString()
  };

  return true;
}

// Get usage stats for a user
export async function getUsageStats(userId: string) {
  // In memory mode, return demo usage stats
  return {
    clientsUsed: 3,
    teamMembersUsed: 2,
    apiCallsThisMonth: 8500,
    reportsGenerated: 25
  };
}

// Check if user can perform an action based on their subscription
export async function checkSubscriptionLimit(
  userId: string, 
  action: 'add_client' | 'add_team_member' | 'generate_report' | 'api_call'
): Promise<boolean> {
  const subscription = await getCurrentSubscription(userId);
  
  if (!subscription) {
    // No subscription, use free tier limits
    const usage = await getUsageStats(userId);
    switch (action) {
      case 'add_client':
        return usage.clientsUsed < 5;
      case 'add_team_member':
        return usage.teamMembersUsed < 2;
      case 'generate_report':
        return usage.reportsGenerated < 50;
      case 'api_call':
        return usage.apiCallsThisMonth < 10000;
      default:
        return false;
    }
  }

  const limits = await getSubscriptionLimits(subscription.plan_name);
  const usage = await getUsageStats(userId);

  switch (action) {
    case 'add_client':
      return limits.maxClients === -1 || usage.clientsUsed < limits.maxClients;
    case 'add_team_member':
      return limits.maxTeamMembers === -1 || usage.teamMembersUsed < limits.maxTeamMembers;
    case 'generate_report':
      return limits.reportsPerMonth === -1 || usage.reportsGenerated < limits.reportsPerMonth;
    case 'api_call':
      return limits.apiCallsPerMonth === -1 || usage.apiCallsThisMonth < limits.apiCallsPerMonth;
    default:
      return false;
  }
}

