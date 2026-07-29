import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Zap, 
  Shield, 
  Globe, 
  Brain, 
  Clock, 
  Database, 
  Share2, 
  Download, 
  Settings,
  Eye,
  Target,
  Filter,
  ArrowRight
} from 'lucide-react';

const features = [
  {
    category: "Core Analytics & Reporting",
    items: [
      {
        icon: BarChart3,
        title: "Real-time Analytics Dashboard",
        description: "Monitor your data as it happens with live dashboards, instant notifications, and real-time metric tracking across all your campaigns.",
        highlight: "Live Updates",
        availableFrom: "starter",
        planBadge: "All Plans",
        systems: ["Basic Dashboard", "Real-time Monitoring", "Core Metrics"]
      },
      {
        icon: TrendingUp,
        title: "Advanced Visualization Engine",
        description: "Beautiful, interactive charts and graphs with custom visualization builder, advanced filtering, and predictive trend analysis.",
        highlight: "Interactive Charts",
        availableFrom: "pro",
        planBadge: "Pro+",
        systems: ["Custom Chart Builder", "Advanced Filters", "Trend Prediction"]
      },
      {
        icon: Download,
        title: "Automated Report Generator",
        description: "AI-powered report generation with custom templates, automated scheduling, white-label branding, and client portal access.",
        highlight: "AI-Powered",
        availableFrom: "pro",
        planBadge: "Pro+",
        systems: ["Report Automation", "Template Builder", "Client Portal"]
      }
    ]
  },
  {
    category: "Data Management & AI Systems",
    items: [
      {
        icon: Database,
        title: "Multi-Platform Integration Hub",
        description: "Connect 10+ core platforms including Google Analytics, Facebook Ads, Instagram, LinkedIn with basic data sync and standard reporting.",
        highlight: "10+ Core Platforms",
        availableFrom: "starter",
        planBadge: "All Plans",
        systems: ["Basic Integrations", "Standard Sync", "Core Platforms Only"]
      },
      {
        icon: Filter,
        title: "Advanced Data Processing Engine",
        description: "AI-powered data cleansing, advanced segmentation, custom attribution modeling, and real-time data transformation with 50+ premium integrations.",
        highlight: "AI Data Processing",
        availableFrom: "pro",
        planBadge: "Pro+",
        systems: ["Data Cleansing AI", "Attribution Modeling", "50+ Integrations", "Custom Segments"]
      },
      {
        icon: Brain,
        title: "Enterprise AI Analytics Suite",
        description: "Full machine learning pipeline with predictive analytics, anomaly detection, revenue forecasting, and custom ML model training.",
        highlight: "Custom ML Models",
        availableFrom: "enterprise",
        planBadge: "Enterprise",
        systems: ["Predictive Analytics", "Custom ML Training", "Anomaly Detection", "Revenue Forecasting"]
      }
    ]
  },
  {
    category: "Team Management & White-Label Systems",
    items: [
      {
        icon: Users,
        title: "Basic Team Management",
        description: "Simple role-based access for up to 3 team members with basic permissions and client access controls.",
        highlight: "3 Team Members",
        availableFrom: "starter",
        planBadge: "All Plans",
        systems: ["Basic Roles", "Simple Permissions", "Client Access Control"]
      },
      {
        icon: Share2,
        title: "Advanced Collaboration Suite",
        description: "Full team collaboration with unlimited members, advanced permissions, client portals, live commenting, and white-label reports.",
        highlight: "Unlimited Team",
        availableFrom: "pro",
        planBadge: "Pro+",
        systems: ["Team Collaboration", "Client Portals", "Advanced Permissions", "White-Label Reports"]
      },
      {
        icon: Eye,
        title: "Complete White-Label Platform",
        description: "Full platform rebrand with custom domains, SSL certificates, branded login pages, custom email templates, and multi-tenant architecture.",
        highlight: "Multi-Tenant",
        availableFrom: "enterprise",
        planBadge: "Enterprise",
        systems: ["Custom Domain", "Full Rebrand", "Multi-Tenant", "Custom Templates", "SSL Certificates"]
      }
    ]
  },
  {
    category: "Performance, Security & API Systems",
    items: [
      {
        icon: Zap,
        title: "Standard Performance",
        description: "Reliable performance with basic caching, standard processing speeds, and 10K API calls per month for essential operations.",
        highlight: "10K API Calls",
        availableFrom: "starter",
        planBadge: "All Plans",
        systems: ["Basic Caching", "Standard Speed", "10K API Limit", "Basic Infrastructure"]
      },
      {
        icon: Globe,
        title: "Advanced Infrastructure & API",
        description: "Enhanced performance with CDN, advanced caching, 100K API calls, priority processing, and 99.9% uptime SLA.",
        highlight: "100K API Calls",
        availableFrom: "pro",
        planBadge: "Pro+",
        systems: ["CDN Network", "Priority Processing", "100K API Limit", "Advanced Caching", "99.9% SLA"]
      },
      {
        icon: Shield,
        title: "Enterprise Security & Unlimited API",
        description: "SOC2 compliance, unlimited API calls, SSO/SAML, audit trails, dedicated infrastructure, custom SLA, and API marketplace access.",
        highlight: "Unlimited API",
        availableFrom: "enterprise",
        planBadge: "Enterprise",
        systems: ["SOC2 Compliance", "Unlimited API", "SSO/SAML", "Audit Trails", "Dedicated Infrastructure", "API Marketplace"]
      }
    ]
  },
  {
    category: "Exclusive Enterprise & API Marketplace",
    items: [
      {
        icon: Settings,
        title: "API Marketplace Access",
        description: "Access to premium API marketplace with 200+ integrations, custom connector development, and revenue sharing opportunities.",
        highlight: "200+ APIs",
        availableFrom: "enterprise",
        planBadge: "Enterprise Only",
        systems: ["API Marketplace", "Custom Connectors", "Revenue Sharing", "Priority Development"]
      },
      {
        icon: Target,
        title: "Advanced Analytics Suite",
        description: "Exclusive access to competitor analysis, advanced attribution modeling, predictive ROI calculator, and custom AI model training.",
        highlight: "AI Model Training",
        availableFrom: "enterprise",
        planBadge: "Enterprise Only",
        systems: ["Competitor Analysis", "Attribution Modeling", "ROI Calculator", "Custom AI Training"]
      },
      {
        icon: Clock,
        title: "Real-Time Intelligence",
        description: "Live monitoring system with instant alerts, real-time data processing, automated insights generation, and proactive optimization recommendations.",
        highlight: "Real-Time AI",
        availableFrom: "enterprise",
        planBadge: "Enterprise Only",
        systems: ["Live Monitoring", "Instant Alerts", "Real-Time Processing", "Automated Insights"]
      }
    ]
  }
];

const metrics = [
  { value: "500M+", label: "Data Points Processed" },
  { value: "<100ms", label: "Average Response Time" },
  { value: "99.9%", label: "Uptime Guarantee" },
  { value: "50+", label: "Platform Integrations" }
];

export default function Features() {
  return (
    <div className="min-h-screen particle-bg">
      {/* Hero Section */}
      <section className="pt-8 pb-20 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm text-muted-foreground">
              <Target className="w-4 h-4 text-accent" />
              <span>Comprehensive Analytics Platform</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight premium-font glow-blue">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-300">Everything Your</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-300">Agency Needs</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              From real-time data visualization to automated client reporting, 
              we've built Flow Analytics - the most comprehensive platform for modern agencies.
            </p>
          </motion.div>

          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {metrics.map((metric, index) => (
              <div key={index} className="glass rounded-2xl p-6 floating">
                <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                  {metric.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Sections */}
      {features.map((category, categoryIndex) => (
        <section key={categoryIndex} className="py-20 px-4">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient">
                {category.category}
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {category.items.map((feature, index) => (
                <div
                  key={index}
                  className={`glass-strong rounded-2xl p-8 floating hover:glow transition-all duration-500 group relative ${
                    feature.availableFrom === 'enterprise' ? 'border-purple-500/30' :
                    feature.availableFrom === 'pro' ? 'border-blue-500/30' : 'border-green-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-xl bg-gradient-primary/20 group-hover:bg-gradient-primary/30 transition-colors">
                      <feature.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className="text-xs px-3 py-1 rounded-full bg-accent/20 text-accent font-medium">
                        {feature.highlight}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        feature.availableFrom === 'enterprise' 
                          ? 'bg-purple-500/20 text-purple-400' :
                        feature.availableFrom === 'pro' 
                          ? 'bg-blue-500/20 text-blue-400' : 
                          'bg-green-500/20 text-green-400'
                      }`}>
                        {feature.planBadge}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {feature.description}
                  </p>

                  {feature.systems && (
                    <div className="mt-4 pt-4 border-t border-border/50">
                      <div className="text-xs font-medium text-muted-foreground mb-2">Included Systems:</div>
                      <div className="flex flex-wrap gap-1">
                        {feature.systems.map((system, idx) => (
                          <span 
                            key={idx} 
                            className="text-xs px-2 py-1 rounded-md bg-background/50 text-muted-foreground border border-border/30"
                          >
                            {system}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Integration Preview */}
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
              Seamless Integrations
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Connect all your favorite tools and platforms in minutes, not weeks.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-8 floating"
          >
            <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
              {[
                'Google Analytics', 'Facebook Ads', 'Instagram', 'LinkedIn', 'Twitter', 'TikTok',
                'Google Ads', 'YouTube', 'Pinterest', 'Snapchat', 'Shopify', 'WooCommerce'
              ].map((platform, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.1 }}
                  className="aspect-square glass rounded-xl flex items-center justify-center p-4 hover:glow-cyan transition-all duration-300"
                >
                  <span className="text-xs font-medium text-center leading-tight">
                    {platform}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <span className="text-sm text-muted-foreground">
                And 40+ more platforms with custom API support
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Plan Comparison Section */}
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
              Choose Your Plan
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              All features are designed to scale with your agency's growth.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                name: 'Starter',
                price: '$29',
                period: '/month',
                description: 'Perfect for small agencies',
                color: 'green',
                features: ['Up to 5 clients', 'Basic analytics', 'Core integrations', 'Email support']
              },
              {
                name: 'Pro',
                price: '$149',
                period: '/month',
                description: 'For growing agencies',
                color: 'blue',
                popular: true,
                features: ['Up to 25 clients', 'AI insights', 'Advanced analytics', 'Priority support', 'White-label reports']
              },
              {
                name: 'Enterprise',
                price: '$499',
                period: '/month',
                description: 'Unlimited scale & customization',
                color: 'purple',
                features: ['Unlimited clients', 'Full white-label platform', 'Custom domain', 'Enterprise security', '24/7 support']
              }
            ].map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`glass-strong rounded-2xl p-8 floating relative ${
                  plan.popular ? 'ring-2 ring-blue-500/50' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.description}</p>
                  <div className="text-4xl font-bold text-gradient">
                    {plan.price}<span className="text-lg text-muted-foreground">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm">
                      <div className={`w-2 h-2 rounded-full bg-${plan.color}-500`}></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className="w-full" 
                  variant={plan.popular ? "default" : "outline"}
                  asChild
                >
                  <Link to="/register">Get Started</Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 floating"
          >
            <Clock className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your
              <br />
              <span className="text-gradient">Analytics Game?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of agencies already using Flow Analytics to deliver 
              better insights and grow their businesses.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="text-lg px-8 py-6 glow" asChild>
                <Link to="/register">
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 glass" asChild>
                <Link to="/dashboard">
                  View Live Demo
                </Link>
              </Button>
            </div>

            <div className="mt-6 text-sm text-muted-foreground">
              No credit card required • 14-day free trial • Cancel anytime
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}