import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useAuth } from './MemoryAuthContext';
import { getCurrentSubscription, getSubscriptionLimits } from '../lib/memorySubscription';
import { SUBSCRIPTION_PLANS } from '../lib/stripe';
import type { Subscription } from '../lib/memorySubscription';

interface SubscriptionLimits {
  maxClients: number;
  maxTeamMembers: number;
  apiCallsPerMonth: number;
  reportsPerMonth: number;
}

interface SubscriptionContextType {
  subscription: Subscription | null;
  limits: SubscriptionLimits | null;
  loading: boolean;
  currentPlan: typeof SUBSCRIPTION_PLANS[keyof typeof SUBSCRIPTION_PLANS] | null;
  isActive: boolean;
  canAddClient: boolean;
  canAddTeamMember: boolean;
  refreshSubscription: () => Promise<void>;
  checkFeatureAccess: (feature: string) => boolean;
  isFeatureAvailable: (feature: string) => boolean;
  canAddFeature: (feature: string) => boolean;
}

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

export function useSubscription() {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    // Return a safe default instead of throwing
    console.warn('useSubscription used outside of SubscriptionProvider, using defaults');
    return {
      subscription: null,
      limits: null,
      loading: false,
      currentPlan: null,
      isActive: false,
      canAddClient: true,
      canAddTeamMember: true,
      refreshSubscription: async () => {},
      checkFeatureAccess: () => false,
      isFeatureAvailable: () => false,
      canAddFeature: () => false,
    };
  }
  return context;
}

interface SubscriptionProviderProps {
  children: ReactNode;
}

export function SubscriptionProvider({ children }: SubscriptionProviderProps) {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [limits, setLimits] = useState<SubscriptionLimits | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshSubscription = async () => {
    if (!user) {
      setSubscription(null);
      setLimits(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const [subscriptionData, subscriptionLimits] = await Promise.all([
        getCurrentSubscription(user.id),
        getSubscriptionLimits(user.id)
      ]);
      
      setSubscription(subscriptionData);
      setLimits(subscriptionLimits);
    } catch (error) {
      console.error('Error loading subscription:', error);
      setSubscription(null);
      setLimits(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshSubscription();
  }, [user]);

  // Derived values
  const currentPlan = subscription?.plan_name 
    ? SUBSCRIPTION_PLANS[subscription.plan_name as keyof typeof SUBSCRIPTION_PLANS] 
    : null;
  
  const isActive = subscription?.status === 'active';
  
  const canAddClient = limits ? (limits.maxClients === -1 || limits.maxClients > 0) : true;
  const canAddTeamMember = limits ? (limits.maxTeamMembers === -1 || limits.maxTeamMembers > 0) : true;

  const checkFeatureAccess = (feature: string): boolean => {
    if (!subscription || !isActive) {
      // Default free plan access
      const freeFeatures = ['basic_analytics', 'monthly_reports', 'email_support'];
      return freeFeatures.includes(feature);
    }

    const planFeatures = currentPlan?.features || [];
    
    // Feature mapping
    const featureMap: Record<string, string[]> = {
      'white_label': ['White-label dashboards', 'Custom branding'],
      'advanced_analytics': ['Advanced analytics & insights'],
      'custom_reports': ['Custom reporting'],
      'team_collaboration': ['Team collaboration'],
      'api_access': ['API access'],
      'priority_support': ['Priority support'],
      'advanced_integrations': ['Advanced integrations'],
      'custom_onboarding': ['Custom onboarding'],
      'sla_guarantees': ['SLA guarantees'],
    };

    const requiredFeatures = featureMap[feature] || [];
    return requiredFeatures.some(reqFeature => 
      planFeatures.some(planFeature => planFeature.includes(reqFeature))
    );
  };

  // AI and premium features availability check
  const isFeatureAvailable = (feature: string): boolean => {
    try {
      if (!subscription || !isActive) {
        return false; // No premium features on free plan
      }

      const planName = subscription.plan_name?.toLowerCase() || 'starter';
      
      const featureAccess: Record<string, string[]> = {
        'ai_insights': ['pro', 'enterprise'],
        'predictive_analytics': ['enterprise'],
        'white_label_basic': ['pro', 'enterprise'],
        'white_label_full': ['enterprise'],
        'advanced_integrations': ['pro', 'enterprise'],
        'custom_reports': ['pro', 'enterprise'],
        'team_collaboration': ['pro', 'enterprise']
      };

      const allowedPlans = featureAccess[feature] || [];
      return allowedPlans.includes(planName);
    } catch (error) {
      console.error('Error checking feature availability:', error);
      return false;
    }
  };

  // Alternative function name for feature checking
  const canAddFeature = (feature: string): boolean => {
    try {
      return isFeatureAvailable(feature);
    } catch (error) {
      console.error('Error checking feature access:', error);
      return false;
    }
  };

  const value = {
    subscription,
    limits,
    loading,
    currentPlan,
    isActive,
    canAddClient,
    canAddTeamMember,
    refreshSubscription,
    checkFeatureAccess,
    isFeatureAvailable,
    canAddFeature,
  };

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  );
}