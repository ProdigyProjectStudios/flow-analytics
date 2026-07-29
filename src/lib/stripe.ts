import { loadStripe } from '@stripe/stripe-js';

// Initialize Stripe
export const stripePromise = loadStripe(
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || ''
);

// Enhanced subscription plans with premium features
export const SUBSCRIPTION_PLANS = {
  starter: {
    name: 'Starter',
    description: 'Perfect for small agencies just getting started',
    monthlyPrice: 29,
    yearlyPrice: 290, // 2 months free
    stripePriceIdMonthly: 'price_starter_monthly',
    stripePriceIdYearly: 'price_starter_yearly',
    features: [
      'Up to 5 clients',
      '3 custom dashboards',
      'Basic analytics & reporting',
      '10K API calls/month',
      'Email support',
      '30-day data retention',
      'Core integrations (GA4, Facebook, Google Ads)',
      'Basic white-label reports'
    ],
    limits: {
      max_clients: 5,
      max_dashboards: 3,
      api_calls_per_month: 10000,
      data_retention_days: 30,
      team_members: 1,
      api_integrations: 3,
      white_label_basic: false,
      custom_reports: 5,
      ai_insights: false
    },
    popular: false
  },
  pro: {
    name: 'Pro',
    description: 'Ideal for growing agencies with multiple clients',
    monthlyPrice: 149,
    yearlyPrice: 1490, // 2 months free
    stripePriceIdMonthly: 'price_pro_monthly',
    stripePriceIdYearly: 'price_pro_yearly',
    features: [
      'Up to 25 clients',
      '15 custom dashboards',
      'Advanced analytics & AI insights',
      '100K API calls/month',
      'Priority support',
      '1-year data retention',
      '10 premium integrations',
      'White-label branding',
      'Custom report builder (25 reports)',
      'AI-powered insights & recommendations',
      'Team collaboration (5 members)',
      'Advanced segments & attribution',
      'Automated report scheduling'
    ],
    limits: {
      max_clients: 25,
      max_dashboards: 15,
      api_calls_per_month: 100000,
      data_retention_days: 365,
      team_members: 5,
      api_integrations: 10,
      white_label_basic: true,
      custom_reports: 25,
      ai_insights: true
    },
    popular: true
  },
  enterprise: {
    name: 'Enterprise',
    description: 'For large agencies requiring unlimited scale & white-label platform',
    monthlyPrice: 499,
    yearlyPrice: 4990, // 2 months free
    stripePriceIdMonthly: 'price_enterprise_monthly',
    stripePriceIdYearly: 'price_enterprise_yearly',
    features: [
      'Unlimited clients',
      'Unlimited dashboards',
      'Full AI & predictive analytics',
      'Unlimited API calls',
      '24/7 phone & email support',
      'Unlimited data retention',
      'Full API marketplace access',
      'Complete white-label platform',
      'Custom domain & SSL',
      'Unlimited team members',
      'Unlimited custom reports',
      'Advanced security (SSO, SAML)',
      'API marketplace revenue sharing',
      'Dedicated account manager',
      'Custom integrations development',
      'Priority feature requests'
    ],
    limits: {
      max_clients: null, // unlimited
      max_dashboards: null,
      api_calls_per_month: null,
      data_retention_days: null,
      team_members: null,
      api_integrations: null,
      white_label_full: true,
      custom_reports: null,
      ai_insights: true,
      predictive_analytics: true,
      advanced_segments: true,
      custom_domain: true,
      api_marketplace_revenue: true
    },
    popular: false
  },
  agency_plus: {
    name: 'Agency Plus',
    description: 'Ultimate solution for enterprise agencies & white-label resellers',
    monthlyPrice: 999,
    yearlyPrice: 9990, // 2 months free  
    stripePriceIdMonthly: 'price_agency_plus_monthly',
    stripePriceIdYearly: 'price_agency_plus_yearly',
    features: [
      'Everything in Enterprise',
      'Multi-tenant white-label platform',
      'Reseller program (up to 70% revenue share)',
      'Custom branding for sub-agencies',
      'Advanced API rate limits (1M+ calls/month)',
      'Priority feature development',
      'Custom integrations included',
      'Dedicated infrastructure',
      'White-glove onboarding',
      'Custom SLA agreements',
      'Advanced compliance (SOC 2, HIPAA)',
      'Custom domain for each sub-agency',
      'Revenue sharing dashboard',
      'Sub-agency management tools'
    ],
    limits: {
      max_clients: null,
      max_dashboards: null,
      api_calls_per_month: null,
      data_retention_days: null,
      team_members: null,
      api_integrations: null,
      white_label_full: true,
      custom_reports: null,
      ai_insights: true,
      predictive_analytics: true,
      advanced_segments: true,
      custom_domain: true,
      api_marketplace_revenue: true,
      reseller_program: true,
      multi_tenant: true
    },
    popular: false
  }
};

// Legacy format for backward compatibility
export const STRIPE_PRICE_IDS = {
  starter: {
    monthly: 'price_starter_monthly',
    yearly: 'price_starter_yearly'
  },
  pro: {
    monthly: 'price_pro_monthly', 
    yearly: 'price_pro_yearly'
  },
  enterprise: {
    monthly: 'price_enterprise_monthly',
    yearly: 'price_enterprise_yearly'
  },
  agency_plus: {
    monthly: 'price_agency_plus_monthly',
    yearly: 'price_agency_plus_yearly'
  }
} as const;

// Premium feature categories for marketing
export const PREMIUM_FEATURES = {
  apiMarketplace: {
    name: 'API Marketplace',
    description: 'Access to 50+ premium integrations with revenue sharing',
    icon: '🔌',
    benefits: [
      'Revenue sharing up to 70%',
      'One-click integration setup',
      'Real-time data synchronization',
      'Custom connector development'
    ]
  },
  whiteLabel: {
    name: 'White-Label Platform',
    description: 'Complete rebrand with your agency\'s identity',
    icon: '🎨',
    benefits: [
      'Custom domain & SSL',
      'Remove all Flow Analytics branding',
      'Custom login pages',
      'Branded client portals',
      'Custom email templates'
    ]
  },
  advancedAnalytics: {
    name: 'AI-Powered Analytics',
    description: 'Machine learning insights and predictive modeling',
    icon: '🤖',
    benefits: [
      'Anomaly detection',
      'Revenue forecasting',
      'Churn prediction',
      'Automated insights',
      'Custom ML models'
    ]
  },
  enterpriseFeatures: {
    name: 'Enterprise Security',
    description: 'Advanced security and compliance features',
    icon: '🔒',
    benefits: [
      'Single Sign-On (SSO)',
      'SAML integration',
      'SOC 2 compliance',
      'Advanced user roles',
      'Audit logs'
    ]
  }
};

// Helper function to get plan details
export function getPlanDetails(planName: string) {
  return SUBSCRIPTION_PLANS[planName as keyof typeof SUBSCRIPTION_PLANS];
}

// Helper function to format price
export function formatPrice(price: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0
  }).format(price);
}

// Helper function to calculate yearly savings
export function calculateYearlySavings(monthlyPrice: number, yearlyPrice: number) {
  const monthlyTotal = monthlyPrice * 12;
  const savings = monthlyTotal - yearlyPrice;
  const percentage = Math.round((savings / monthlyTotal) * 100);
  return { savings, percentage };
}

// Calculate potential ARR for different plan combinations
export function calculateARRProjections() {
  return {
    conservative: {
      starter: { customers: 50, arr: 50 * 290 },
      pro: { customers: 25, arr: 25 * 1490 },
      enterprise: { customers: 5, arr: 5 * 4990 },
      total: (50 * 290) + (25 * 1490) + (5 * 4990)
    },
    optimistic: {
      starter: { customers: 100, arr: 100 * 290 },
      pro: { customers: 75, arr: 75 * 1490 },
      enterprise: { customers: 15, arr: 15 * 4990 },
      agency_plus: { customers: 3, arr: 3 * 9990 },
      total: (100 * 290) + (75 * 1490) + (15 * 4990) + (3 * 9990)
    }
  };
}

// Check if user has access to premium feature
export function hasFeatureAccess(userPlan: string, feature: string): boolean {
  const plan = SUBSCRIPTION_PLANS[userPlan as keyof typeof SUBSCRIPTION_PLANS];
  if (!plan) return false;
  
  // Check if feature exists in plan limits
  return plan.limits[feature as keyof typeof plan.limits] !== false;
}

// Get feature usage limits for a plan
export function getFeatureLimit(userPlan: string, feature: string): number | null {
  const plan = SUBSCRIPTION_PLANS[userPlan as keyof typeof SUBSCRIPTION_PLANS];
  if (!plan) return 0;
  
  const limit = plan.limits[feature as keyof typeof plan.limits];
  return typeof limit === 'number' ? limit : null; // null means unlimited
}

// Stripe color scheme for consistent branding
export const STRIPE_COLORS = {
  primary: '#635bff',
  success: '#00d924',
  warning: '#ffb946',
  error: '#df1b41'
};