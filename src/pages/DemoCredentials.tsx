import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Eye, Lock, Copy, Check } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface DemoAccount {
  role: string;
  email: string;
  password: string;
  name: string;
  company: string;
  access: string[];
  description: string;
  badgeColor: string;
}

const demoAccounts: DemoAccount[] = [
  {
    role: 'Admin',
    email: 'admin@flowanalytics.com',
    password: 'demo123',
    name: 'Admin User',
    company: 'Flow Analytics Demo',
    access: ['Dashboard', 'Clients', 'Marketplace', 'AI Analytics', 'White Label', 'Billing'],
    description: 'Full platform access with all administrative privileges. Can manage all clients, configure white-label settings, and access billing information.',
    badgeColor: 'bg-red-500'
  },
  {
    role: 'Manager',
    email: 'manager@flowanalytics.com',
    password: 'demo123',
    name: 'Manager User',
    company: 'GrowthCo Agency',
    access: ['Dashboard', 'Clients', 'Marketplace', 'AI Analytics', 'Billing'],
    description: 'Management-level access for agency operations. Can view and manage clients, access advanced analytics, and handle billing, but cannot modify white-label settings.',
    badgeColor: 'bg-blue-500'
  },
  {
    role: 'User',
    email: 'user@flowanalytics.com',
    password: 'demo123',
    name: 'Client User',
    company: 'TechCorp Solutions',
    access: ['Dashboard', 'Marketplace'],
    description: 'Standard user access for clients. Can view their dashboard analytics and browse the integration marketplace, but cannot access client management or billing features.',
    badgeColor: 'bg-green-500'
  }
];

export default function DemoCredentials() {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const copyToClipboard = async (text: string, type: 'email' | 'password') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedEmail(type === 'email' ? text : `${text}-password`);
      setTimeout(() => setCopiedEmail(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="min-h-screen bg-background particle-bg">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Shield className="w-16 h-16 mx-auto mb-6 text-primary glow" />
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Demo Login Credentials
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Test the role-based access system with these demo accounts. Each role has different permissions to showcase the platform's security architecture.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {demoAccounts.map((account, index) => (
            <motion.div
              key={account.role}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="glass h-full hover:glow-primary transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-xl">{account.name}</CardTitle>
                    <Badge className={`${account.badgeColor} text-white`}>
                      {account.role}
                    </Badge>
                  </div>
                  <CardDescription className="text-muted-foreground">
                    {account.company}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {account.description}
                  </p>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        Email
                      </label>
                      <div className="flex items-center space-x-2 mt-1">
                        <code className="flex-1 text-sm bg-muted/50 px-3 py-2 rounded border font-mono">
                          {account.email}
                        </code>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(account.email, 'email')}
                          className="p-2 hover:bg-muted/20"
                        >
                          {copiedEmail === account.email ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        Password
                      </label>
                      <div className="flex items-center space-x-2 mt-1">
                        <code className="flex-1 text-sm bg-muted/50 px-3 py-2 rounded border font-mono">
                          {account.password}
                        </code>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(account.password, 'password')}
                          className="p-2 hover:bg-muted/20"
                        >
                          {copiedEmail === `${account.password}-password` ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2 block">
                      Access Permissions
                    </label>
                    <div className="flex flex-wrap gap-1">
                      {account.access.map((permission) => (
                        <Badge key={permission} variant="outline" className="text-xs">
                          {permission}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full glow" asChild>
                    <a href="/login" className="flex items-center justify-center space-x-2">
                      <Lock className="w-4 h-4" />
                      <span>Login as {account.role}</span>
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Card className="glass max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center justify-center space-x-2">
                <Users className="w-6 h-6 text-primary" />
                <span>Role-Based Access Control</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div>
                  <h4 className="font-semibold text-red-400 mb-2">👑 Admin Access</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Complete platform control</li>
                    <li>• White-label customization</li>
                    <li>• All client management</li>
                    <li>• Billing and subscriptions</li>
                    <li>• Advanced AI analytics</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-400 mb-2">👔 Manager Access</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Client dashboard access</li>
                    <li>• Analytics and reporting</li>
                    <li>• Marketplace integrations</li>
                    <li>• Billing information</li>
                    <li>• Limited admin features</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-green-400 mb-2">👤 User Access</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Personal dashboard only</li>
                    <li>• Basic analytics viewing</li>
                    <li>• Integration marketplace</li>
                    <li>• Read-only permissions</li>
                    <li>• Client-specific data</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-primary/10 rounded-lg border border-primary/20">
                <div className="flex items-center space-x-2 mb-2">
                  <Eye className="w-5 h-5 text-primary" />
                  <span className="font-medium">Demo Instructions</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Use any of the credentials above to log in and experience different access levels. The navigation menu will automatically adjust based on the user's role, demonstrating the platform's sophisticated permission system.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}