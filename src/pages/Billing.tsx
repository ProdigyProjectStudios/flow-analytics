import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Download, Settings, Bell } from 'lucide-react';
import { useAuth } from '../contexts/MemoryAuthContext';

export default function Billing() {
  const { user, profile } = useAuth();

  // Check if user has access to billing page (admin and manager only)
  if (profile && !['admin', 'manager'].includes(profile.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center particle-bg">
        <div className="text-center max-w-md mx-auto">
          <div className="w-24 h-24 bg-muted/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <CreditCard className="w-12 h-12 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Access Restricted</h3>
          <p className="text-muted-foreground mb-6">
            Billing and subscription management is restricted to Admin and Manager roles only. This protects sensitive financial information.
          </p>
          <p className="text-sm text-muted-foreground">
            Current access level: <span className="font-medium capitalize">{profile.role}</span>
          </p>
        </div>
      </div>
    );
  }

  const [currentPlan] = useState('Pro');
  const [billingPeriod] = useState('monthly');

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Billing & Subscription
          </h1>
          <p className="text-muted-foreground">
            Manage your subscription, billing information, and payment history.
          </p>
        </motion.div>

        {/* Current Plan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold">Current Plan</h2>
            <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
              Active
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-purple-400">{currentPlan} Plan</h3>
              <p className="text-muted-foreground">
                {billingPeriod === 'monthly' ? '$149/month' : '$1,490/year'}
              </p>
            </div>
            <button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-6 py-2 rounded-lg transition-all duration-300">
              Upgrade Plan
            </button>
          </div>
        </motion.div>

        {/* Billing Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <CreditCard className="w-6 h-6 text-purple-400" />
            <h2 className="text-xl font-semibold">Payment Method</h2>
          </div>
          
          <div className="flex items-center justify-between bg-muted/50 rounded-lg p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded flex items-center justify-center text-white text-xs font-bold">
                VISA
              </div>
              <div>
                <p className="font-medium">•••• •••• •••• 4242</p>
                <p className="text-sm text-muted-foreground">Expires 12/2027</p>
              </div>
            </div>
            <button className="text-purple-400 hover:text-purple-300 transition-colors">
              Update
            </button>
          </div>
        </motion.div>

        {/* Usage & Limits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50 mb-8"
        >
          <h2 className="text-xl font-semibold mb-6">Usage This Month</h2>
          
          <div className="space-y-4">
            {[
              { label: 'Clients', used: 12, limit: 25, percentage: 48 },
              { label: 'API Calls', used: 45000, limit: 100000, percentage: 45 },
              { label: 'Reports Generated', used: 23, limit: 100, percentage: 23 }
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{item.label}</span>
                  <span className="text-muted-foreground">
                    {item.used.toLocaleString()} / {item.limit.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-cyan-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Invoices */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border/50"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Recent Invoices</h2>
            <button className="text-purple-400 hover:text-purple-300 transition-colors text-sm">
              View All
            </button>
          </div>
          
          <div className="space-y-3">
            {[
              { date: 'Jan 15, 2025', amount: '$149.00', status: 'Paid' },
              { date: 'Dec 15, 2024', amount: '$149.00', status: 'Paid' },
              { date: 'Nov 15, 2024', amount: '$149.00', status: 'Paid' }
            ].map((invoice, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-border/30 last:border-0">
                <div>
                  <p className="font-medium">{invoice.date}</p>
                  <p className="text-sm text-muted-foreground">Pro Plan - Monthly</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-medium">{invoice.amount}</span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs">
                    {invoice.status}
                  </span>
                  <button className="text-muted-foreground hover:text-foreground transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}