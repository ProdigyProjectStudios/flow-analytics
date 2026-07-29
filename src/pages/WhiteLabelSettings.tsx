import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Upload, 
  Eye, 
  Save, 
  RefreshCw,
  Globe,
  Mail,
  Settings,
  Crown,
  Image,
  Type,
  Link,
  Shield,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '@/contexts/MemoryAuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface WhiteLabelSettings {
  company_name: string;
  company_logo_url: string;
  primary_color: string;
  secondary_color: string;
  accent_color: string;
  font_family: string;
  custom_domain: string;
  domain_verified: boolean;
  ssl_enabled: boolean;
  favicon_url: string;
  login_background_url: string;
  email_template_header: string;
  email_template_footer: string;
  remove_branding: boolean;
  custom_css: string;
  terms_url: string;
  privacy_url: string;
  support_email: string;
  support_phone: string;
}

const DEFAULT_SETTINGS: WhiteLabelSettings = {
  company_name: 'Your Agency Name',
  company_logo_url: '',
  primary_color: '#3b82f6',
  secondary_color: '#8b5cf6',
  accent_color: '#06b6d4',
  font_family: 'Inter',
  custom_domain: '',
  domain_verified: false,
  ssl_enabled: false,
  favicon_url: '',
  login_background_url: '',
  email_template_header: '',
  email_template_footer: '',
  remove_branding: false,
  custom_css: '',
  terms_url: '',
  privacy_url: '',
  support_email: '',
  support_phone: ''
};

const FONT_OPTIONS = [
  { value: 'Inter', label: 'Inter (Modern & Clean)' },
  { value: 'Poppins', label: 'Poppins (Friendly & Rounded)' },
  { value: 'Roboto', label: 'Roboto (Professional)' },
  { value: 'Open Sans', label: 'Open Sans (Versatile)' },
  { value: 'Montserrat', label: 'Montserrat (Elegant)' },
  { value: 'Lato', label: 'Lato (Humanist)' },
  { value: 'Source Sans Pro', label: 'Source Sans Pro (Technical)' }
];

export default function WhiteLabelSettings() {
  const { user, profile } = useAuth();

  // Check if user has access to white label settings (admin only)
  if (profile && profile.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center particle-bg">
        <div className="text-center max-w-md mx-auto">
          <div className="w-24 h-24 bg-muted/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Crown className="w-12 h-12 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Admin Access Required</h3>
          <p className="text-muted-foreground mb-6">
            White-label customization is restricted to administrators only. This feature allows complete branding control of the platform.
          </p>
          <p className="text-sm text-muted-foreground">
            Current access level: <span className="font-medium capitalize">{profile.role}</span>
          </p>
        </div>
      </div>
    );
  }

  const [settings, setSettings] = useState<WhiteLabelSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  // Mock subscription access - always allow for demo
  const hasWhiteLabelAccess = true;
  const hasFullWhiteLabel = true;

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setLoading(true);
    try {
      // Simulate loading delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Load saved settings or defaults
      const savedSettings = localStorage.getItem('whiteLabelSettings');
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveSettings = async () => {
    setSaving(true);
    try {
      // Simulate saving delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Save to localStorage for demo
      localStorage.setItem('whiteLabelSettings', JSON.stringify(settings));

      // Show success (in real app, would use toast)
      console.log('Settings saved successfully!');
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleColorChange = (colorType: 'primary_color' | 'secondary_color' | 'accent_color', value: string) => {
    setSettings(prev => ({
      ...prev,
      [colorType]: value
    }));
  };

  const handleFileUpload = (fileType: 'logo' | 'favicon' | 'background', file: File) => {
    // Create fake URL for demo
    const fakeUrl = URL.createObjectURL(file);

    const fieldMap = {
      logo: 'company_logo_url',
      favicon: 'favicon_url',
      background: 'login_background_url'
    };

    setSettings(prev => ({
      ...prev,
      [fieldMap[fileType]]: fakeUrl
    }));
  };

  const verifyDomain = async () => {
    if (!settings.custom_domain) return;

    setLoading(true);
    try {
      // Simulate domain verification
      await new Promise(resolve => setTimeout(resolve, 2000));

      setSettings(prev => ({
        ...prev,
        domain_verified: true,
        ssl_enabled: true
      }));

      console.log('Domain verified successfully!');
    } catch (error) {
      console.error('Error verifying domain:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen particle-bg p-6">
      <div className="max-w-6xl mx-auto">
        {/* Clean Mobile Header */}
      <div className="mb-6 text-center">
        <div className="flex flex-col items-center text-center mb-3">
          <div className="p-2 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-2">
            <Settings className="w-5 h-5 text-primary" />
          </div>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">White-Label Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Customize branding & domain
          </p>
        </div>
      </div>

        <Tabs defaultValue="branding" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="branding">Branding</TabsTrigger>
            <TabsTrigger value="domain">Domain</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>

          {/* Branding Tab */}
          <TabsContent value="branding" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Company Information */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Company Information</CardTitle>
                  <CardDescription>
                    Basic information about your agency
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="company_name">Company Name</Label>
                    <Input
                      id="company_name"
                      value={settings.company_name}
                      onChange={(e) => setSettings(prev => ({ ...prev, company_name: e.target.value }))}
                      placeholder="Your Agency Name"
                    />
                  </div>

                  <div>
                    <Label htmlFor="support_email">Support Email</Label>
                    <Input
                      id="support_email"
                      type="email"
                      value={settings.support_email}
                      onChange={(e) => setSettings(prev => ({ ...prev, support_email: e.target.value }))}
                      placeholder="support@youragency.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="support_phone">Support Phone</Label>
                    <Input
                      id="support_phone"
                      value={settings.support_phone}
                      onChange={(e) => setSettings(prev => ({ ...prev, support_phone: e.target.value }))}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Brand Assets */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Brand Assets</CardTitle>
                  <CardDescription>
                    Upload your logo, favicon, and background images
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Company Logo</Label>
                    <div className="flex items-center gap-4 mt-2">
                      {settings.company_logo_url && (
                        <img 
                          src={settings.company_logo_url} 
                          alt="Logo" 
                          className="w-12 h-12 object-contain rounded"
                        />
                      )}
                      <Button
                        variant="outline"
                        onClick={() => {
                          const input = document.createElement('input');
                          input.type = 'file';
                          input.accept = 'image/*';
                          input.onchange = (e) => {
                            const file = (e.target as HTMLInputElement).files?.[0];
                            if (file) handleFileUpload('logo', file);
                          };
                          input.click();
                        }}
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Logo
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label>Favicon</Label>
                    <div className="flex items-center gap-4 mt-2">
                      {settings.favicon_url && (
                        <img 
                          src={settings.favicon_url} 
                          alt="Favicon" 
                          className="w-6 h-6 object-contain rounded"
                        />
                      )}
                      <Button
                        variant="outline"
                        onClick={() => {
                          const input = document.createElement('input');
                          input.type = 'file';
                          input.accept = 'image/*';
                          input.onchange = (e) => {
                            const file = (e.target as HTMLInputElement).files?.[0];
                            if (file) handleFileUpload('favicon', file);
                          };
                          input.click();
                        }}
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Favicon
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label>Login Background</Label>
                    <div className="flex items-center gap-4 mt-2">
                      <Button
                        variant="outline"
                        onClick={() => {
                          const input = document.createElement('input');
                          input.type = 'file';
                          input.accept = 'image/*';
                          input.onchange = (e) => {
                            const file = (e.target as HTMLInputElement).files?.[0];
                            if (file) handleFileUpload('background', file);
                          };
                          input.click();
                        }}
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Background
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Color Scheme */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Color Scheme</CardTitle>
                  <CardDescription>
                    Customize your brand colors
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="primary_color">Primary Color</Label>
                    <div className="flex items-center gap-4 mt-2">
                      <input
                        type="color"
                        id="primary_color"
                        value={settings.primary_color}
                        onChange={(e) => handleColorChange('primary_color', e.target.value)}
                        className="w-12 h-12 rounded border border-border"
                      />
                      <Input
                        value={settings.primary_color}
                        onChange={(e) => handleColorChange('primary_color', e.target.value)}
                        placeholder="#3b82f6"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="secondary_color">Secondary Color</Label>
                    <div className="flex items-center gap-4 mt-2">
                      <input
                        type="color"
                        id="secondary_color"
                        value={settings.secondary_color}
                        onChange={(e) => handleColorChange('secondary_color', e.target.value)}
                        className="w-12 h-12 rounded border border-border"
                      />
                      <Input
                        value={settings.secondary_color}
                        onChange={(e) => handleColorChange('secondary_color', e.target.value)}
                        placeholder="#8b5cf6"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="accent_color">Accent Color</Label>
                    <div className="flex items-center gap-4 mt-2">
                      <input
                        type="color"
                        id="accent_color"
                        value={settings.accent_color}
                        onChange={(e) => handleColorChange('accent_color', e.target.value)}
                        className="w-12 h-12 rounded border border-border"
                      />
                      <Input
                        value={settings.accent_color}
                        onChange={(e) => handleColorChange('accent_color', e.target.value)}
                        placeholder="#06b6d4"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Typography */}
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Typography</CardTitle>
                  <CardDescription>
                    Choose your brand's font family
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="font_family">Font Family</Label>
                    <select
                      id="font_family"
                      value={settings.font_family}
                      onChange={(e) => setSettings(prev => ({ ...prev, font_family: e.target.value }))}
                      className="w-full mt-2 px-3 py-2 bg-background border border-border rounded-md"
                    >
                      {FONT_OPTIONS.map(font => (
                        <option key={font.value} value={font.value}>
                          {font.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="p-4 glass-strong rounded-lg">
                    <p className="text-sm text-muted-foreground mb-2">Preview:</p>
                    <div style={{ fontFamily: settings.font_family }}>
                      <h3 className="text-xl font-bold mb-2">Sample Heading</h3>
                      <p className="text-muted-foreground">
                        This is how your chosen font will appear in the dashboard interface.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Domain Tab */}
          <TabsContent value="domain" className="space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Custom Domain</CardTitle>
                <CardDescription>
                  Set up your custom domain for a fully branded experience
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="custom_domain">Custom Domain</Label>
                  <div className="flex items-center gap-4 mt-2">
                    <Input
                      id="custom_domain"
                      value={settings.custom_domain}
                      onChange={(e) => setSettings(prev => ({ ...prev, custom_domain: e.target.value }))}
                      placeholder="analytics.youragency.com"
                    />
                    <Button
                      onClick={verifyDomain}
                      disabled={!settings.custom_domain || loading}
                      variant="outline"
                    >
                      {loading ? (
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Shield className="w-4 h-4 mr-2" />
                      )}
                      Verify
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    {settings.domain_verified ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-yellow-400" />
                    )}
                    <span className="text-sm">
                      Domain Verification: {settings.domain_verified ? 'Verified' : 'Pending'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {settings.ssl_enabled ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-yellow-400" />
                    )}
                    <span className="text-sm">
                      SSL Certificate: {settings.ssl_enabled ? 'Active' : 'Pending'}
                    </span>
                  </div>
                </div>

                <div className="p-4 glass-strong rounded-lg">
                  <h4 className="font-semibold mb-2">DNS Configuration</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Add these DNS records to your domain:
                  </p>
                  <div className="font-mono text-xs space-y-1">
                    <div>CNAME: {settings.custom_domain || 'yourdomain.com'} → app.analyticspro.com</div>
                    <div>TXT: _analyticspro-verification → abc123def456</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Templates Tab */}
          <TabsContent value="templates" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Email Templates</CardTitle>
                  <CardDescription>
                    Customize email headers and footers
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="email_header">Email Header</Label>
                    <Textarea
                      id="email_header"
                      value={settings.email_template_header}
                      onChange={(e) => setSettings(prev => ({ ...prev, email_template_header: e.target.value }))}
                      placeholder="Custom header content for all emails..."
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="email_footer">Email Footer</Label>
                    <Textarea
                      id="email_footer"
                      value={settings.email_template_footer}
                      onChange={(e) => setSettings(prev => ({ ...prev, email_template_footer: e.target.value }))}
                      placeholder="Custom footer content for all emails..."
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="glass">
                <CardHeader>
                  <CardTitle>Legal Pages</CardTitle>
                  <CardDescription>
                    Links to your terms and privacy policy
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="terms_url">Terms of Service URL</Label>
                    <Input
                      id="terms_url"
                      value={settings.terms_url}
                      onChange={(e) => setSettings(prev => ({ ...prev, terms_url: e.target.value }))}
                      placeholder="https://youragency.com/terms"
                    />
                  </div>

                  <div>
                    <Label htmlFor="privacy_url">Privacy Policy URL</Label>
                    <Input
                      id="privacy_url"
                      value={settings.privacy_url}
                      onChange={(e) => setSettings(prev => ({ ...prev, privacy_url: e.target.value }))}
                      placeholder="https://youragency.com/privacy"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Advanced Tab */}
          <TabsContent value="advanced" className="space-y-6">
            <Card className="glass">
              <CardHeader>
                <CardTitle>Advanced Settings</CardTitle>
                <CardDescription>
                  Advanced customization options
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="remove_branding">Remove Flow Analytics Branding</Label>
                    <p className="text-sm text-muted-foreground">
                      Hide all Flow Analytics branding from the interface
                    </p>
                  </div>
                  <Switch
                    id="remove_branding"
                    checked={settings.remove_branding}
                    onCheckedChange={(checked) => setSettings(prev => ({ ...prev, remove_branding: checked }))}
                  />
                </div>

                <div>
                  <Label htmlFor="custom_css">Custom CSS</Label>
                  <Textarea
                    id="custom_css"
                    value={settings.custom_css}
                    onChange={(e) => setSettings(prev => ({ ...prev, custom_css: e.target.value }))}
                    placeholder="/* Custom CSS styles */
.dashboard-header {
  background: linear-gradient(...);
}"
                    rows={8}
                    className="font-mono text-sm"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    Add custom CSS to further customize the appearance
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}