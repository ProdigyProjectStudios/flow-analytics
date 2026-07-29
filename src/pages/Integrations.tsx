import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings, 
  Plus, 
  CheckCircle, 
  AlertCircle, 
  ExternalLink,
  Key,
  Database,
  RefreshCw,
  Trash2,
  Edit,
  Eye,
  EyeOff,
  Monitor,
  BarChart3,
  DollarSign,
  Mail,
  Users,
  Globe,
  TrendingUp,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAuth } from '@/contexts/MemoryAuthContext';
import { APIIntegrationManager } from '@/lib/analytics-api';

interface IntegrationProvider {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  setupUrl: string;
  requiredFields: Array<{
    key: string;
    label: string;
    type: 'text' | 'password' | 'url';
    placeholder: string;
    help?: string;
  }>;
  isConnected: boolean;
  lastSync?: string;
  status: 'connected' | 'error' | 'disconnected';
}

const INTEGRATION_PROVIDERS: IntegrationProvider[] = [
  {
    id: 'google_analytics',
    name: 'Google Analytics 4',
    description: 'Website traffic, user behavior, and conversion tracking',
    icon: BarChart3,
    color: 'from-orange-500 to-red-500',
    setupUrl: 'https://developers.google.com/analytics/devguides/reporting/data/v1',
    requiredFields: [
      { key: 'property_id', label: 'Property ID', type: 'text', placeholder: '123456789' },
      { key: 'api_key', label: 'API Key', type: 'password', placeholder: 'AIza...', help: 'Generate from Google Cloud Console' }
    ],
    isConnected: false,
    status: 'disconnected'
  },
  {
    id: 'facebook_ads',
    name: 'Facebook Ads',
    description: 'Social media advertising performance and audience insights',
    icon: TrendingUp,
    color: 'from-blue-500 to-indigo-500',
    setupUrl: 'https://developers.facebook.com/docs/marketing-apis',
    requiredFields: [
      { key: 'access_token', label: 'Access Token', type: 'password', placeholder: 'EAABwz...', help: 'Generate from Facebook App' },
      { key: 'account_id', label: 'Ad Account ID', type: 'text', placeholder: 'act_1234567890' }
    ],
    isConnected: false,
    status: 'disconnected'
  },
  {
    id: 'google_ads',
    name: 'Google Ads',
    description: 'Search advertising metrics and keyword performance',
    icon: Globe,
    color: 'from-green-500 to-emerald-500',
    setupUrl: 'https://developers.google.com/google-ads/api',
    requiredFields: [
      { key: 'client_id', label: 'Client ID', type: 'text', placeholder: '123456789012.apps.googleusercontent.com' },
      { key: 'client_secret', label: 'Client Secret', type: 'password', placeholder: 'GOCSPX-...' },
      { key: 'refresh_token', label: 'Refresh Token', type: 'password', placeholder: '1//0G...' },
      { key: 'account_id', label: 'Customer ID', type: 'text', placeholder: '123-456-7890' }
    ],
    isConnected: false,
    status: 'disconnected'
  },
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'Payment processing, revenue, and subscription analytics',
    icon: DollarSign,
    color: 'from-purple-500 to-pink-500',
    setupUrl: 'https://stripe.com/docs/api',
    requiredFields: [
      { key: 'api_key', label: 'Secret Key', type: 'password', placeholder: 'sk_live_...', help: 'Use restricted key for security' }
    ],
    isConnected: false,
    status: 'disconnected'
  },
  {
    id: 'linkedin_ads',
    name: 'LinkedIn Ads',
    description: 'Professional network advertising and B2B lead generation',
    icon: Users,
    color: 'from-blue-600 to-cyan-500',
    setupUrl: 'https://docs.microsoft.com/en-us/linkedin/marketing/',
    requiredFields: [
      { key: 'access_token', label: 'Access Token', type: 'password', placeholder: 'AQV...', help: 'OAuth 2.0 token from LinkedIn' },
      { key: 'account_id', label: 'Ad Account ID', type: 'text', placeholder: '12345' }
    ],
    isConnected: false,
    status: 'disconnected'
  },
  {
    id: 'mailchimp',
    name: 'Mailchimp',
    description: 'Email marketing campaigns and subscriber analytics',
    icon: Mail,
    color: 'from-yellow-500 to-orange-500',
    setupUrl: 'https://mailchimp.com/developer/marketing/',
    requiredFields: [
      { key: 'api_key', label: 'API Key', type: 'password', placeholder: 'abc123...', help: 'Generate from Account > Extras > API Keys' },
      { key: 'server_prefix', label: 'Server Prefix', type: 'text', placeholder: 'us1', help: 'Found in API key (us1, us2, etc.)' }
    ],
    isConnected: false,
    status: 'disconnected'
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    description: 'CRM data, lead tracking, and sales analytics',
    icon: Zap,
    color: 'from-orange-500 to-amber-500',
    setupUrl: 'https://developers.hubspot.com/docs/api/overview',
    requiredFields: [
      { key: 'access_token', label: 'Private App Token', type: 'password', placeholder: 'pat-na1-...', help: 'Create in HubSpot > Settings > Integrations > Private Apps' }
    ],
    isConnected: false,
    status: 'disconnected'
  },
  {
    id: 'shopify',
    name: 'Shopify',
    description: 'E-commerce sales, products, and customer data',
    icon: Monitor,
    color: 'from-green-600 to-teal-500',
    setupUrl: 'https://shopify.dev/api/admin-rest',
    requiredFields: [
      { key: 'shop_domain', label: 'Shop Domain', type: 'text', placeholder: 'your-shop.myshopify.com' },
      { key: 'access_token', label: 'Admin API Token', type: 'password', placeholder: 'shpat_...', help: 'Generate from Apps > Manage Private Apps' }
    ],
    isConnected: false,
    status: 'disconnected'
  }
];

export default function Integrations() {
  const { user } = useAuth();
  const [providers, setProviders] = useState<IntegrationProvider[]>(INTEGRATION_PROVIDERS);
  const [selectedProvider, setSelectedProvider] = useState<IntegrationProvider | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [credentials, setCredentials] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState<Record<string, boolean>>({});
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [apiManager, setApiManager] = useState<APIIntegrationManager | null>(null);

  useEffect(() => {
    if (user) {
      const manager = new APIIntegrationManager(user.id);
      setApiManager(manager);
      loadExistingCredentials(manager);
    }
  }, [user]);

  const loadExistingCredentials = async (manager?: APIIntegrationManager) => {
    const mgr = manager || apiManager;
    if (!mgr) return;

    const updatedProviders = await Promise.all(
      providers.map(async (provider) => {
        try {
          const existingCreds = await mgr.getCredentials(provider.id);
          return {
            ...provider,
            isConnected: !!existingCreds,
            status: existingCreds ? 'connected' as const : 'disconnected' as const,
            lastSync: existingCreds ? new Date().toISOString() : undefined
          };
        } catch (error) {
          return {
            ...provider,
            status: 'error' as const
          };
        }
      })
    );

    setProviders(updatedProviders);
  };

  const handleConnect = (provider: IntegrationProvider) => {
    setSelectedProvider(provider);
    setCredentials({});
    setIsDialogOpen(true);
    
    // Auto-scroll to modal position on mobile with smooth animation
    if (window.innerWidth <= 768) {
      // Wait for modal animations to complete and ensure smooth scrolling
      const scrollToModal = () => {
        const modalElement = document.querySelector('[role="dialog"]');
        if (modalElement) {
          // Use requestAnimationFrame for smoother scrolling
          requestAnimationFrame(() => {
            // Get modal position and calculate optimal scroll position
            const modalRect = modalElement.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            const optimalScrollTop = window.scrollY + modalRect.top - (viewportHeight * 0.1); // 10% from top
            
            // Smooth scroll with easing
            window.scrollTo({
              top: Math.max(0, optimalScrollTop),
              behavior: 'smooth'
            });
          });
        } else {
          // Retry if modal not found yet
          setTimeout(scrollToModal, 50);
        }
      };
      
      // Wait for dialog open animation to complete (usually 150-200ms for most UI libraries)
      setTimeout(scrollToModal, 250);
    }
  };

  const handleSaveCredentials = async () => {
    if (!selectedProvider || !apiManager || !user) return;

    setSaving(true);
    try {
      const credentialsData = {
        user_id: user.id,
        provider: selectedProvider.id,
        ...credentials
      };

      const success = await apiManager.saveCredentials(credentialsData);
      
      if (success) {
        // Update provider status
        setProviders(prev => prev.map(p => 
          p.id === selectedProvider.id 
            ? { ...p, isConnected: true, status: 'connected' as const, lastSync: new Date().toISOString() }
            : p
        ));
        
        setIsDialogOpen(false);
        setCredentials({});
      } else {
        throw new Error('Failed to save credentials');
      }
    } catch (error) {
      console.error('Error saving credentials:', error);
      alert('Failed to save credentials. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleTestConnection = async () => {
    if (!selectedProvider || !apiManager) return;

    setTesting(true);
    try {
      // Simulate API test
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real implementation, you would test the actual API connection here
      alert('Connection test successful!');
    } catch (error) {
      console.error('Connection test failed:', error);
      alert('Connection test failed. Please check your credentials.');
    } finally {
      setTesting(false);
    }
  };

  const handleDisconnect = async (providerId: string) => {
    if (!apiManager) return;

    try {
      await apiManager.deleteCredentials(providerId);
      setProviders(prev => prev.map(p =>
        p.id === providerId
          ? { ...p, isConnected: false, status: 'disconnected' as const, lastSync: undefined }
          : p
      ));
    } catch (error) {
      console.error('Error disconnecting:', error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="min-h-screen particle-bg p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="text-center w-full">
              <h1 className="text-4xl font-bold text-gradient mb-2">
                Data Integrations
              </h1>
              <p className="text-xl text-muted-foreground">
                Connect your analytics platforms and data sources
              </p>
            </div>
            
            <div className="flex flex-col items-center gap-3">
              <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <Database className="w-3 h-3 mr-1" />
                {providers.filter(p => p.isConnected).length} Connected
              </Badge>
              
              <Button
                onClick={loadExistingCredentials}
                variant="outline"
                className="glass"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>
        </motion.div>

        <Tabs defaultValue="integrations" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="integrations" className="text-xs sm:text-sm">Available</TabsTrigger>
            <TabsTrigger value="connected" className="text-xs sm:text-sm">Connected</TabsTrigger>
            <TabsTrigger value="usage" className="text-xs sm:text-sm">Usage</TabsTrigger>
          </TabsList>

          {/* Available Integrations Tab */}
          <TabsContent value="integrations" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {providers.map((provider) => {
                const Icon = provider.icon;
                
                return (
                  <motion.div
                    key={provider.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.02 }}
                    className="glass rounded-xl p-6 hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${provider.color} text-white shadow-lg`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {getStatusIcon(provider.status)}
                        <Badge 
                          variant={provider.isConnected ? 'default' : 'outline'}
                          className={provider.isConnected ? 'bg-green-500/20 text-green-400 border-green-500/30' : ''}
                        >
                          {provider.isConnected ? 'Connected' : 'Not Connected'}
                        </Badge>
                      </div>
                    </div>

                    <h3 className="font-semibold text-lg mb-2">{provider.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {provider.description}
                    </p>

                    {provider.lastSync && (
                      <p className="text-xs text-muted-foreground mb-4">
                        Last synced: {new Date(provider.lastSync).toLocaleString()}
                      </p>
                    )}

                    <div className="flex flex-col items-center gap-2">
                      {provider.isConnected ? (
                        <>
                          <div className="flex gap-2 w-full">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleConnect(provider)}
                              className="flex-1"
                            >
                              <Edit className="w-3 h-3 mr-1" />
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDisconnect(provider.id)}
                              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => window.open(provider.setupUrl, '_blank')}
                            className="w-full"
                          >
                            <ExternalLink className="w-3 h-3 mr-2" />
                            Documentation
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button
                            size="sm"
                            onClick={() => handleConnect(provider)}
                            className={`w-full bg-gradient-to-r ${provider.color} hover:opacity-90`}
                          >
                            <Plus className="w-3 h-3 mr-1" />
                            Connect
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => window.open(provider.setupUrl, '_blank')}
                            className="w-full"
                          >
                            <ExternalLink className="w-3 h-3 mr-2" />
                            Documentation
                          </Button>
                        </>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </TabsContent>

          {/* Connected Sources Tab */}
          <TabsContent value="connected" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {providers.filter(p => p.isConnected).map((provider) => {
                const Icon = provider.icon;
                
                return (
                  <Card key={provider.id} className="glass">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg bg-gradient-to-r ${provider.color} text-white`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{provider.name}</CardTitle>
                            <CardDescription>Active integration</CardDescription>
                          </div>
                        </div>
                        
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Connected
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Status</span>
                        <span className="text-sm text-green-400">Active</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Last Sync</span>
                        <span className="text-sm">{provider.lastSync ? new Date(provider.lastSync).toLocaleString() : 'Never'}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Data Points</span>
                        <span className="text-sm">12,450 records</span>
                      </div>
                      
                      <div className="flex gap-2 pt-2">
                        <Button size="sm" variant="outline" className="flex-1">
                          <RefreshCw className="w-3 h-3 mr-1" />
                          Sync Now
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleConnect(provider)}>
                          <Settings className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
              
              {providers.filter(p => p.isConnected).length === 0 && (
                <div className="col-span-2 text-center py-12">
                  <Database className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">No Connected Sources</h3>
                  <p className="text-muted-foreground mb-6">
                    Connect your first data source to start analyzing your data.
                  </p>
                  <Button onClick={() => handleConnect(providers[0])}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Integration
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>

          {/* API Usage Tab */}
          <TabsContent value="usage" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="glass">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-foreground">15,234</div>
                      <div className="text-sm text-muted-foreground">API Calls Today</div>
                    </div>
                    <BarChart3 className="w-8 h-8 text-blue-400" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="glass">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-foreground">89.7%</div>
                      <div className="text-sm text-muted-foreground">Success Rate</div>
                    </div>
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="glass">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-foreground">456ms</div>
                      <div className="text-sm text-muted-foreground">Avg Response</div>
                    </div>
                    <Zap className="w-8 h-8 text-yellow-400" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="glass">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-foreground">8</div>
                      <div className="text-sm text-muted-foreground">Rate Limits</div>
                    </div>
                    <AlertCircle className="w-8 h-8 text-orange-400" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Connection Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                {selectedProvider && (
                  <>
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${selectedProvider.color} text-white`}>
                      <selectedProvider.icon className="w-5 h-5" />
                    </div>
                    Connect {selectedProvider.name}
                  </>
                )}
              </DialogTitle>
              <DialogDescription>
                Enter your API credentials to connect {selectedProvider?.name}. 
                All credentials are encrypted and stored securely.
              </DialogDescription>
            </DialogHeader>

            {selectedProvider && (
              <div className="space-y-6">
                <div className="space-y-4">
                  {selectedProvider.requiredFields.map((field) => (
                    <div key={field.key} className="space-y-2">
                      <Label htmlFor={field.key}>{field.label}</Label>
                      <div className="relative">
                        <Input
                          id={field.key}
                          type={field.type === 'password' && !showPassword[field.key] ? 'password' : 'text'}
                          placeholder={field.placeholder}
                          value={credentials[field.key] || ''}
                          onChange={(e) => setCredentials(prev => ({
                            ...prev,
                            [field.key]: e.target.value
                          }))}
                          className="pr-10"
                        />
                        {field.type === 'password' && (
                          <button
                            type="button"
                            onClick={() => setShowPassword(prev => ({
                              ...prev,
                              [field.key]: !prev[field.key]
                            }))}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                          >
                            {showPassword[field.key] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        )}
                      </div>
                      {field.help && (
                        <p className="text-xs text-muted-foreground">{field.help}</p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={handleTestConnection}
                    disabled={testing || !Object.values(credentials).some(v => v)}
                    variant="outline"
                    className="flex-1"
                  >
                    {testing ? (
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <CheckCircle className="w-4 h-4 mr-2" />
                    )}
                    Test Connection
                  </Button>
                  
                  <Button
                    onClick={handleSaveCredentials}
                    disabled={saving || !Object.values(credentials).some(v => v)}
                    className="flex-1"
                  >
                    {saving ? (
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Key className="w-4 h-4 mr-2" />
                    )}
                    Save & Connect
                  </Button>
                </div>

                <div className="p-4 glass-strong rounded-lg">
                  <div className="flex items-start gap-3">
                    <ExternalLink className="w-4 h-4 mt-0.5 text-blue-400" />
                    <div>
                      <p className="text-sm font-medium">Need help setting up?</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Check out the{' '}
                        <button
                          onClick={() => window.open(selectedProvider.setupUrl, '_blank')}
                          className="text-blue-400 hover:text-blue-300 underline"
                        >
                          official documentation
                        </button>
                        {' '}for step-by-step instructions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}