import { supabase } from './supabase';
import { stripePromise, SUBSCRIPTION_PLANS } from './stripe';
import type { Database } from './supabase';

export type Subscription = Database['public']['Tables']['subscriptions']['Row'];

// Get user's current subscription
export async function getCurrentSubscription(userId: string) {
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'active')
    .single();

  if (error && error.code !== 'PGRST116') {
    console.error('Error fetching subscription:', error);
    throw error;
  }

  return data;
}

// Create Stripe customer
export async function createStripeCustomer(userId: string, email: string, name?: string) {
  try {
    const customer = await stripe.customers.create({
      email,
      name,
      metadata: {
        supabase_user_id: userId,
      },
    });

    return customer;
  } catch (error) {
    console.error('Error creating Stripe customer:', error);
    throw error;
  }
}

// Create subscription in Supabase
export async function createSubscription(subscriptionData: {
  userId: string;
  stripeCustomerId: string;
  stripeSubscriptionId: string;
  stripePriceId: string;
  planName: string;
  status: string;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
}) {
  const { data, error } = await supabase
    .from('subscriptions')
    .insert({
      user_id: subscriptionData.userId,
      stripe_customer_id: subscriptionData.stripeCustomerId,
      stripe_subscription_id: subscriptionData.stripeSubscriptionId,
      stripe_price_id: subscriptionData.stripePriceId,
      plan_name: subscriptionData.planName,
      status: subscriptionData.status,
      current_period_start: subscriptionData.currentPeriodStart.toISOString(),
      current_period_end: subscriptionData.currentPeriodEnd.toISOString(),
    })
    .select()
    .single();

  if (error) {
    console.error('Error creating subscription:', error);
    throw error;
  }

  return data;
}

// Update subscription in Supabase
export async function updateSubscription(subscriptionId: string, updates: Partial<Subscription>) {
  const { data, error } = await supabase
    .from('subscriptions')
    .update(updates)
    .eq('stripe_subscription_id', subscriptionId)
    .select()
    .single();

  if (error) {
    console.error('Error updating subscription:', error);
    throw error;
  }

  return data;
}

// Create Stripe checkout session
export async function createCheckoutSession(
  userId: string,
  planName: keyof typeof SUBSCRIPTION_PLANS,
  isYearly: boolean,
  successUrl: string,
  cancelUrl: string
) {
  try {
    // Get or create Stripe customer
    const { data: profile } = await supabase
      .from('profiles')
      .select('email, first_name, last_name')
      .eq('id', userId)
      .single();

    if (!profile) {
      throw new Error('User profile not found');
    }

    let customer;
    const existingSubscription = await getCurrentSubscription(userId);
    
    if (existingSubscription?.stripe_customer_id) {
      customer = await stripe.customers.retrieve(existingSubscription.stripe_customer_id);
    } else {
      customer = await createStripeCustomer(
        userId,
        profile.email,
        `${profile.first_name} ${profile.last_name}`.trim()
      );
    }

    const priceId = getPriceId(planName, isYearly);
    
    const session = await stripe.checkout.sessions.create({
      customer: customer.id,
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: {
        user_id: userId,
        plan_name: planName,
      },
      subscription_data: {
        metadata: {
          user_id: userId,
          plan_name: planName,
        },
      },
    });

    return session;
  } catch (error) {
    console.error('Error creating checkout session:', error);
    throw error;
  }
}

// Create Stripe billing portal session
export async function createBillingPortalSession(userId: string, returnUrl: string) {
  try {
    const subscription = await getCurrentSubscription(userId);
    
    if (!subscription?.stripe_customer_id) {
      throw new Error('No active subscription found');
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: subscription.stripe_customer_id,
      return_url: returnUrl,
    });

    return session;
  } catch (error) {
    console.error('Error creating billing portal session:', error);
    throw error;
  }
}

// Cancel subscription
export async function cancelSubscription(userId: string, cancelAtPeriodEnd = true) {
  try {
    const subscription = await getCurrentSubscription(userId);
    
    if (!subscription?.stripe_subscription_id) {
      throw new Error('No active subscription found');
    }

    const stripeSubscription = await stripe.subscriptions.update(
      subscription.stripe_subscription_id,
      {
        cancel_at_period_end: cancelAtPeriodEnd,
      }
    );

    // Update in Supabase
    await updateSubscription(subscription.stripe_subscription_id, {
      cancel_at_period_end: cancelAtPeriodEnd,
      status: cancelAtPeriodEnd ? 'active' : 'canceled',
    });

    return stripeSubscription;
  } catch (error) {
    console.error('Error canceling subscription:', error);
    throw error;
  }
}

// Get subscription usage and limits
export async function getSubscriptionLimits(userId: string) {
  const subscription = await getCurrentSubscription(userId);
  
  if (!subscription) {
    return SUBSCRIPTION_PLANS.starter.limits; // Default to starter limits for free users
  }

  const planName = subscription.plan_name as keyof typeof SUBSCRIPTION_PLANS;
  return SUBSCRIPTION_PLANS[planName]?.limits || SUBSCRIPTION_PLANS.starter.limits;
}

// Check if user can perform action based on their plan limits
export async function checkPlanLimit(userId: string, feature: string) {
  const limits = await getSubscriptionLimits(userId);
  
  switch (feature) {
    case 'add_client': {
      const { count } = await supabase
        .from('clients')
        .select('*', { count: 'exact', head: true })
        .eq('agency_id', userId)
        .eq('status', 'active');
      
      return limits.maxClients === -1 || (count || 0) < limits.maxClients;
    }
    case 'add_team_member': {
      // TODO: Implement team members count check
      return true;
    }
    default:
      return true;
  }
}

// Record usage for usage-based billing
export async function recordUsage(
  userId: string,
  metricName: string,
  quantity: number = 1
) {
  const subscription = await getCurrentSubscription(userId);
  
  if (!subscription) {
    return; // No subscription, no usage tracking
  }

  const { error } = await supabase
    .from('usage_records')
    .insert({
      user_id: userId,
      subscription_id: subscription.id,
      metric_name: metricName,
      quantity,
    });

  if (error) {
    console.error('Error recording usage:', error);
  }
}