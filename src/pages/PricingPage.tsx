import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Choose Your Plan
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Scale your agency with powerful analytics tools. Start free, upgrade when you need more.
          </p>
        </motion.div>

        {/* Simple Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {[
            {
              name: 'Starter',
              price: '$29',
              features: ['5 Clients', 'Basic Analytics', 'Email Support']
            },
            {
              name: 'Pro',
              price: '$149',
              features: ['25 Clients', 'Advanced Analytics', 'AI Insights', 'Priority Support']
            },
            {
              name: 'Enterprise',
              price: '$499',
              features: ['Unlimited Clients', 'Full AI Analytics', 'White-label', '24/7 Support']
            }
          ].map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-card/50 backdrop-blur-sm rounded-3xl p-8 border border-border/50 hover:border-purple-500/50 transition-all duration-300 flex flex-col h-full"
            >
              <div className="text-center flex-grow flex flex-col">
                <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                <div className="text-4xl font-bold mb-6 text-purple-400">{plan.price}<span className="text-lg text-muted-foreground">/mo</span></div>
                <ul className="space-y-3 mb-8 min-h-[120px] flex flex-col justify-start">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center">✓</div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <Button size="lg" className="w-full" asChild>
                    <Link to={`/checkout?plan=${plan.name.toLowerCase()}&billing=monthly`}>
                      Get Started
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold mb-8">All plans include</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Real-time Analytics',
              'Custom Dashboards', 
              'Data Export',
              'Mobile App Access'
            ].map((feature, index) => (
              <div key={index} className="bg-card/30 backdrop-blur-sm rounded-xl p-6 border border-border/30">
                <div className="text-lg font-semibold">{feature}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}