import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Check, Star, Zap, Crown, ArrowRight, Shield, Globe, Users } from 'lucide-react';
import { useState } from 'react';

const plans = [
  {
    name: "Starter",
    description: "Perfect for small agencies and freelancers",
    price: { monthly: 49, yearly: 39 },
    icon: Zap,
    color: "accent",
    popular: false,
    features: [
      "Up to 5 client accounts",
      "10 data source integrations",
      "Real-time dashboards",
      "Basic reporting",
      "Email support",
      "Standard templates",
      "Monthly report automation",
      "Basic white-labeling"
    ],
    limits: "5 users included"
  },
  {
    name: "Professional",
    description: "For growing agencies with multiple clients",
    price: { monthly: 149, yearly: 119 },
    icon: Star,
    color: "primary",
    popular: true,
    features: [
      "Up to 25 client accounts",
      "50+ data source integrations",
      "Advanced analytics & AI insights",
      "Custom report builder",
      "Priority support",
      "Custom branding & domains",
      "Weekly automated reports",
      "Team collaboration tools",
      "API access",
      "Advanced filtering"
    ],
    limits: "15 users included"
  },
  {
    name: "Enterprise",
    description: "For large agencies and enterprise teams",
    price: { monthly: 399, yearly: 319 },
    icon: Crown,
    color: "accent",
    popular: false,
    features: [
      "Unlimited client accounts",
      "All integrations included",
      "AI-powered recommendations",
      "Custom dashboard builder",
      "24/7 dedicated support",
      "Full white-label solution",
      "Real-time report delivery",
      "Advanced team management",
      "Custom API development",
      "Advanced security features",
      "SLA guarantee",
      "On-premise deployment option"
    ],
    limits: "Unlimited users"
  }
];

const features = [
  {
    category: "Analytics & Reporting",
    items: [
      { name: "Real-time Dashboards", starter: true, pro: true, enterprise: true },
      { name: "Custom Report Builder", starter: false, pro: true, enterprise: true },
      { name: "AI-Powered Insights", starter: false, pro: true, enterprise: true },
      { name: "Advanced Visualizations", starter: false, pro: true, enterprise: true },
      { name: "Predictive Analytics", starter: false, pro: false, enterprise: true }
    ]
  },
  {
    category: "Integrations & Data",
    items: [
      { name: "Basic Integrations (10)", starter: true, pro: false, enterprise: false },
      { name: "Advanced Integrations (50+)", starter: false, pro: true, enterprise: true },
      { name: "Custom API Connections", starter: false, pro: true, enterprise: true },
      { name: "Real-time Data Sync", starter: false, pro: true, enterprise: true },
      { name: "Data Warehouse Integration", starter: false, pro: false, enterprise: true }
    ]
  },
  {
    category: "Team & Client Management",
    items: [
      { name: "Basic User Management", starter: true, pro: true, enterprise: true },
      { name: "Role-based Permissions", starter: false, pro: true, enterprise: true },
      { name: "Client Portal Access", starter: false, pro: true, enterprise: true },
      { name: "Advanced Team Features", starter: false, pro: false, enterprise: true },
      { name: "SSO & SAML Support", starter: false, pro: false, enterprise: true }
    ]
  }
];

const faqs = [
  {
    question: "Can I change plans anytime?",
    answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and billing is prorated."
  },
  {
    question: "Is there a free trial?",
    answer: "We offer a 14-day free trial for all plans. No credit card required to get started."
  },
  {
    question: "What happens to my data if I cancel?",
    answer: "You can export all your data anytime. We keep your data for 30 days after cancellation for easy reactivation."
  },
  {
    question: "Do you offer custom enterprise solutions?",
    answer: "Yes, we offer custom solutions for large enterprises with specific requirements. Contact our sales team for details."
  }
];

export default function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('yearly');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen particle-bg">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm text-muted-foreground">
              <Star className="w-4 h-4 text-accent" />
              <span>Transparent Pricing</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gradient leading-tight">
              Simple Pricing
              <br />
              <span className="text-foreground">Powerful Results</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              Choose the perfect plan for your agency. Scale up as you grow, 
              with transparent pricing and no hidden fees.
            </p>
            
            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mb-16">
              <span className={`text-sm ${billingPeriod === 'monthly' ? 'text-foreground' : 'text-muted-foreground'}`}>
                Monthly
              </span>
              <button
                onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
                className="relative w-16 h-8 bg-muted rounded-full p-1 transition-colors"
              >
                <motion.div
                  className="w-6 h-6 bg-primary rounded-full shadow-lg"
                  animate={{ x: billingPeriod === 'yearly' ? 32 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              </button>
              <span className={`text-sm ${billingPeriod === 'yearly' ? 'text-foreground' : 'text-muted-foreground'}`}>
                Yearly
                <span className="ml-2 px-2 py-1 bg-accent/20 text-accent text-xs rounded-full">
                  Save 20%
                </span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Pricing Cards */}
      <section className="pb-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`relative glass-strong rounded-3xl p-8 floating transition-all duration-500 ${
                  plan.popular ? 'glow scale-105' : 'hover:glow'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-primary text-sm font-medium px-4 py-2 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-${plan.color}/20 mb-4`}>
                    <plan.icon className={`w-8 h-8 text-${plan.color}`} />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-6">{plan.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-5xl font-bold text-gradient">
                      ${plan.price[billingPeriod]}
                    </span>
                    <span className="text-muted-foreground ml-2">
                      /{billingPeriod === 'monthly' ? 'month' : 'month, billed yearly'}
                    </span>
                  </div>
                  
                  <Button 
                    size="lg" 
                    className={`w-full ${plan.popular ? 'glow' : ''}`}
                    variant={plan.popular ? 'default' : 'outline'}
                    asChild
                  >
                    <Link to="/register">
                      Get Started
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <div className="text-sm text-muted-foreground mb-4">
                    {plan.limits}
                  </div>
                  
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Feature Comparison */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
              Feature Comparison
            </h2>
            <p className="text-xl text-muted-foreground">
              Compare features across all plans to find what's right for you.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-8 overflow-x-auto"
          >
            {features.map((category, categoryIndex) => (
              <div key={categoryIndex} className="mb-8 last:mb-0">
                <h3 className="text-lg font-semibold mb-4 text-primary">
                  {category.category}
                </h3>
                
                <div className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="grid grid-cols-4 gap-4 py-3 border-b border-border/20 last:border-0">
                      <div className="text-sm">{item.name}</div>
                      <div className="text-center">
                        {item.starter ? (
                          <Check className="w-5 h-5 text-green-400 mx-auto" />
                        ) : (
                          <span className="text-muted-foreground">−</span>
                        )}
                      </div>
                      <div className="text-center">
                        {item.pro ? (
                          <Check className="w-5 h-5 text-green-400 mx-auto" />
                        ) : (
                          <span className="text-muted-foreground">−</span>
                        )}
                      </div>
                      <div className="text-center">
                        {item.enterprise ? (
                          <Check className="w-5 h-5 text-green-400 mx-auto" />
                        ) : (
                          <span className="text-muted-foreground">−</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            
            <div className="grid grid-cols-4 gap-4 pt-6 border-t border-border/20">
              <div></div>
              <div className="text-center">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/register">Choose Starter</Link>
                </Button>
              </div>
              <div className="text-center">
                <Button size="sm" asChild>
                  <Link to="/register">Choose Pro</Link>
                </Button>
              </div>
              <div className="text-center">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/register">Choose Enterprise</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
              Frequently Asked Questions
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <div key={index} className="glass rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 text-left hover:bg-muted/20 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{faq.question}</h3>
                    <motion.div
                      animate={{ rotate: openFaq === index ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.div>
                  </div>
                </button>
                
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === index ? 'auto' : 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 text-muted-foreground">
                    {faq.answer}
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Trust Indicators */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Shield,
                title: "Enterprise Security",
                description: "SOC2 compliant with bank-level encryption"
              },
              {
                icon: Globe,
                title: "99.9% Uptime SLA",
                description: "Reliable infrastructure with global CDN"
              },
              {
                icon: Users,
                title: "24/7 Support",
                description: "Dedicated support team for all plans"
              }
            ].map((item, index) => (
              <div key={index} className="glass rounded-2xl p-6 text-center">
                <item.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}