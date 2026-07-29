import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Star, 
  Download, 
  DollarSign, 
  Zap, 
  CheckCircle, 
  ExternalLink,
  TrendingUp,
  Shield,
  Clock,
  Users,
  BarChart3,
  ShoppingCart,
  Mail,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/MemoryAuthContext';
import { useSubscription } from '@/contexts/SubscriptionContext';

// Mock API marketplace data (in real app, this would come from Supabase)
const MARKETPLACE_INTEGRATIONS = [
  {
    id: '1',
    name: 'Google Analytics 4',
    description: 'Complete GA4 integration with real-time data sync and advanced reporting',
    category: 'analytics',
    provider: 'google',
    logo_url: '🔍',
    status: 'active',
    pricing_model: 'free',
    monthly_price: 0,
    setup_complexity: 'medium',
    auth_type: 'oauth',
    webhook_support: true,
    real_time_data: true,
    rate_limit_per_hour: 10000,
    total_installs: 12847,
    average_rating: 4.9,
    features: [
      'Real-time visitor tracking',
      'E-commerce conversion tracking',
      'Custom event monitoring',
      'Audience insights',
      'Goal completion tracking'
    ]
  },
  {
    id: '2',
    name: 'Shopify Plus',
    description: 'Advanced e-commerce analytics with inventory and sales forecasting',
    category: 'ecommerce',
    provider: 'shopify',
    logo_url: '🛒',
    status: 'active',
    pricing_model: 'premium',
    monthly_price: 1500, // $15/month
    setup_complexity: 'easy',
    auth_type: 'api_key',
    webhook_support: true,
    real_time_data: true,
    rate_limit_per_hour: 15000,
    total_installs: 8934,
    average_rating: 4.8,
    features: [
      'Sales performance tracking',
      'Inventory level monitoring',
      'Customer lifetime value',
      'Product recommendation engine',
      'Abandoned cart recovery'
    ]
  },
  {
    id: '3',
    name: 'Facebook Ads Pro',
    description: 'Advanced Facebook & Instagram advertising analytics with AI optimization',
    category: 'advertising',
    provider: 'facebook',
    logo_url: '📱',
    status: 'active',
    pricing_model: 'premium',
    monthly_price: 2500, // $25/month
    setup_complexity: 'easy',
    auth_type: 'oauth',
    webhook_support: true,
    real_time_data: false,
    rate_limit_per_hour: 5000,
    total_installs: 15632,
    average_rating: 4.7,
    features: [
      'Cross-platform attribution',
      'Audience overlap analysis',
      'Creative performance insights',
      'Automated bid optimization',
      'ROI forecasting'
    ]
  },
  {
    id: '4',
    name: 'Salesforce CRM',
    description: 'Complete CRM integration with lead scoring and pipeline analytics',
    category: 'crm',
    provider: 'salesforce',
    logo_url: '☁️',
    status: 'active',
    pricing_model: 'premium',
    monthly_price: 3500, // $35/month
    setup_complexity: 'advanced',
    auth_type: 'oauth',
    webhook_support: true,
    real_time_data: false,
    rate_limit_per_hour: 5000,
    total_installs: 6742,
    average_rating: 4.6,
    features: [
      'Lead scoring automation',
      'Pipeline velocity tracking',
      'Customer journey mapping',
      'Sales forecasting',
      'Territory performance'
    ]
  },
  {
    id: '5',
    name: 'TikTok Ads (Beta)',
    description: 'Next-generation TikTok advertising analytics with viral content insights',
    category: 'advertising',
    provider: 'tiktok',
    logo_url: '🎵',
    status: 'beta',
    pricing_model: 'premium',
    monthly_price: 1200, // $12/month
    setup_complexity: 'medium',
    auth_type: 'oauth',
    webhook_support: false,
    real_time_data: false,
    rate_limit_per_hour: 2500,
    total_installs: 2156,
    average_rating: 4.4,
    features: [
      'Viral content tracking',
      'Trending hashtag analysis',
      'Audience demographics',
      'Creative performance',
      'Influencer collaboration metrics'
    ]
  },
  {
    id: '6',
    name: 'HubSpot Marketing',
    description: 'Comprehensive marketing automation with lead nurturing analytics',
    category: 'crm',
    provider: 'hubspot',
    logo_url: '🧲',
    status: 'active',
    pricing_model: 'premium',
    monthly_price: 2000, // $20/month
    setup_complexity: 'medium',
    auth_type: 'oauth',
    webhook_support: true,
    real_time_data: true,
    rate_limit_per_hour: 7500,
    total_installs: 9841,
    average_rating: 4.8,
    features: [
      'Email campaign tracking',
      'Lead nurturing workflows',
      'Content performance',
      'Social media monitoring',
      'Marketing attribution'
    ]
  }
];

const CATEGORIES = [
  { id: 'all', name: 'All Categories', icon: BarChart3 },
  { id: 'analytics', name: 'Analytics', icon: TrendingUp },
  { id: 'advertising', name: 'Advertising', icon: Zap },
  { id: 'ecommerce', name: 'E-commerce', icon: ShoppingCart },
  { id: 'crm', name: 'CRM', icon: Users },
  { id: 'email', name: 'Email Marketing', icon: Mail },
  { id: 'social', name: 'Social Media', icon: MessageSquare }
];

interface IntegrationCardProps {
  integration: typeof MARKETPLACE_INTEGRATIONS[0];
  onInstall: (id: string) => void;
  isInstalled: boolean;
  userPlan: string;
}

const IntegrationCard = ({ integration, onInstall, isInstalled, userPlan }: IntegrationCardProps) => {
  const canInstall = userPlan === 'enterprise' || userPlan === 'agency_plus' || 
                    (userPlan === 'pro' && integration.pricing_model === 'free') ||
                    (userPlan === 'starter' && integration.pricing_model === 'free');

  return (
    <motion.div
      className="glass rounded-2xl p-6 floating hover:glow transition-all duration-300"
      whileHover={{ scale: 1.02 }}
      layout
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="text-3xl">{integration.logo_url}</div>
          <div>
            <h3 className="font-semibold text-lg text-foreground">{integration.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <Badge 
                variant={integration.status === 'active' ? 'default' : 'secondary'}
                className="text-xs"
              >
                {integration.status}
              </Badge>
              <Badge 
                variant={integration.pricing_model === 'free' ? 'secondary' : 'outline'}
                className="text-xs"
              >
                {integration.pricing_model === 'free' ? 'Free' : `$${integration.monthly_price / 100}/mo`}
              </Badge>
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="flex items-center gap-1 mb-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium">{integration.average_rating}</span>
          </div>
          <div className="text-xs text-muted-foreground">
            {integration.total_installs.toLocaleString()} installs
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
        {integration.description}
      </p>

      {/* Features */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-1">
          {integration.features.slice(0, 3).map((feature, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {feature}
            </Badge>
          ))}
          {integration.features.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{integration.features.length - 3} more
            </Badge>
          )}
        </div>
      </div>

      {/* Technical Details */}
      <div className="grid grid-cols-3 gap-4 mb-4 p-3 glass-strong rounded-lg">
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            {integration.real_time_data ? (
              <Zap className="w-4 h-4 text-green-400" />
            ) : (
              <Clock className="w-4 h-4 text-yellow-400" />
            )}
          </div>
          <div className="text-xs text-muted-foreground">
            {integration.real_time_data ? 'Real-time' : 'Batch'}
          </div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Shield className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-xs text-muted-foreground capitalize">
            {integration.setup_complexity}
          </div>
        </div>

        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <BarChart3 className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-xs text-muted-foreground">
            {(integration.rate_limit_per_hour / 1000).toFixed(0)}K/hr
          </div>
        </div>
      </div>

      {/* Install Button */}
      <div className="flex gap-2">
        {isInstalled ? (
          <Button variant="outline" className="flex-1" disabled>
            <CheckCircle className="w-4 h-4 mr-2" />
            Installed
          </Button>
        ) : canInstall ? (
          <Button 
            onClick={() => onInstall(integration.id)}
            className="flex-1 glow"
          >
            <Download className="w-4 h-4 mr-2" />
            Install
          </Button>
        ) : (
          <Button variant="outline" className="flex-1" disabled>
            <Shield className="w-4 h-4 mr-2" />
            Upgrade Required
          </Button>
        )}

        <Button variant="outline" size="icon">
          <ExternalLink className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default function APIMarketplace() {
  const { user } = useAuth();
  const { subscription } = useSubscription();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [installedIntegrations, setInstalledIntegrations] = useState<string[]>([]);

  const userPlan = subscription?.plan_name || 'starter';

  const handleInstall = async (integrationId: string) => {
    // In real app, this would call the backend API
    setInstalledIntegrations(prev => [...prev, integrationId]);

    // Show success notification
    // toast.success('Integration installed successfully!');
  };

  const filteredIntegrations = MARKETPLACE_INTEGRATIONS.filter(integration => {
    const matchesSearch = integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         integration.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || integration.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen particle-bg p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-4xl font-bold text-gradient mb-4">API Marketplace</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Discover and install premium integrations to supercharge your analytics
          </p>

          {/* Revenue Sharing Banner for Enterprise+ */}
          {(userPlan === 'enterprise' || userPlan === 'agency_plus') && (
            <div className="glass-strong rounded-xl p-4 mb-6 border border-primary/20">
              <div className="flex items-center gap-3">
                <DollarSign className="w-6 h-6 text-green-400" />
                <div>
                  <h3 className="font-semibold text-foreground">Revenue Sharing Enabled</h3>
                  <p className="text-sm text-muted-foreground">
                    Earn 30-70% commission on premium integrations installed by your clients
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search integrations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 glass"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto">
              {CATEGORIES.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="whitespace-nowrap"
                >
                  <category.icon className="w-4 h-4 mr-2" />
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-primary mb-1">50+</div>
            <div className="text-sm text-muted-foreground">Integrations</div>
          </div>
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-accent mb-1">25K+</div>
            <div className="text-sm text-muted-foreground">Active Installs</div>
          </div>
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-cyan-400 mb-1">4.8★</div>
            <div className="text-sm text-muted-foreground">Avg Rating</div>
          </div>
          <div className="glass rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-green-400 mb-1">99.9%</div>
            <div className="text-sm text-muted-foreground">Uptime</div>
          </div>
        </motion.div>

        {/* Integrations Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredIntegrations.map((integration, index) => (
            <motion.div
              key={integration.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <IntegrationCard
                integration={integration}
                onInstall={handleInstall}
                isInstalled={installedIntegrations.includes(integration.id)}
                userPlan={userPlan}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* No Results */}
        {filteredIntegrations.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">No integrations found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search terms or category filter
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}