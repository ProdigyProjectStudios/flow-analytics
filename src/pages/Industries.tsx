
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  ShoppingCart, 
  Building2, 
  Stethoscope, 
  GraduationCap, 
  Car, 
  Home, 
  Plane, 
  Utensils,
  ArrowRight,
  TrendingUp,
  Users,
  DollarSign,
  BarChart3
} from 'lucide-react';

export default function Industries() {
  const industries = [
    {
      id: 'ecommerce',
      icon: ShoppingCart,
      title: 'E-commerce',
      description: 'Complete analytics suite for online retailers and e-commerce agencies',
      features: ['Revenue Attribution', 'Customer Journey Analytics', 'Conversion Optimization', 'Cart Abandonment Tracking'],
      metrics: ['35% Revenue Increase', '2.4x ROAS Improvement', '60% Time Saved'],
      link: '/industries/ecommerce',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'saas',
      icon: Building2,
      title: 'SaaS & Technology',
      description: 'Specialized analytics for software companies and tech startups',
      features: ['User Engagement Tracking', 'Churn Analysis', 'Feature Adoption', 'Revenue Metrics'],
      metrics: ['45% Churn Reduction', '3x User Engagement', '25% MRR Growth'],
      link: '/industries/saas',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'healthcare',
      icon: Stethoscope,
      title: 'Healthcare',
      description: 'HIPAA-compliant analytics for healthcare providers and medical practices',
      features: ['Patient Journey Analysis', 'Appointment Optimization', 'Treatment Outcomes', 'Compliance Reporting'],
      metrics: ['30% Patient Retention', '50% Efficiency Gain', '99.9% Compliance'],
      link: '/industries/healthcare',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'education',
      icon: GraduationCap,
      title: 'Education',
      description: 'Student performance and institutional analytics for educational organizations',
      features: ['Student Performance Tracking', 'Enrollment Analytics', 'Course Optimization', 'Learning Outcomes'],
      metrics: ['40% Student Success', '25% Enrollment Growth', '60% Admin Efficiency'],
      link: '/industries/education',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'automotive',
      icon: Car,
      title: 'Automotive',
      description: 'Comprehensive analytics for automotive dealers and manufacturers',
      features: ['Sales Performance', 'Inventory Management', 'Customer Lifecycle', 'Service Analytics'],
      metrics: ['30% Sales Increase', '45% Inventory Turn', '55% Customer Satisfaction'],
      link: '/industries/automotive',
      color: 'from-gray-500 to-slate-600'
    },
    {
      id: 'realestate',
      icon: Home,
      title: 'Real Estate',
      description: 'Market analysis and lead tracking for real estate professionals',
      features: ['Lead Management', 'Market Analysis', 'Property Performance', 'Client Journey'],
      metrics: ['50% Lead Conversion', '35% Market Share', '40% Deal Velocity'],
      link: '/industries/realestate',
      color: 'from-teal-500 to-cyan-600'
    },
    {
      id: 'travel',
      icon: Plane,
      title: 'Travel & Hospitality',
      description: 'Booking analytics and customer experience optimization',
      features: ['Booking Analytics', 'Customer Experience', 'Revenue Management', 'Seasonal Trends'],
      metrics: ['25% Booking Rate', '40% Revenue Increase', '60% Customer Satisfaction'],
      link: '/industries/travel',
      color: 'from-indigo-500 to-purple-600'
    },
    {
      id: 'restaurant',
      icon: Utensils,
      title: 'Food & Restaurant',
      description: 'Analytics for restaurants, food delivery, and hospitality businesses',
      features: ['Order Analytics', 'Customer Preferences', 'Inventory Optimization', 'Delivery Performance'],
      metrics: ['35% Order Value', '28% Customer Retention', '45% Operational Efficiency'],
      link: '/industries/restaurant',
      color: 'from-yellow-500 to-orange-600'
    }
  ];

  const stats = [
    { icon: TrendingUp, value: '500+', label: 'Industries Served' },
    { icon: Users, value: '10,000+', label: 'Active Clients' },
    { icon: DollarSign, value: '$2B+', label: 'Revenue Tracked' },
    { icon: BarChart3, value: '99.9%', label: 'Uptime SLA' }
  ];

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
              <BarChart3 className="w-4 h-4 text-accent" />
              <span>Industry Solutions</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight premium-font glow-blue">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-300">Analytics Built for</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-300">Your Industry</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              Specialized analytics solutions tailored to your industry's unique challenges and opportunities. 
              From e-commerce to healthcare, we've got you covered.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Button size="lg" className="text-lg px-8 py-6 glow" asChild>
                <Link to="/register">
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 glass" asChild>
                <Link to="/pricing">
                  View Pricing
                </Link>
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {stats.map((stat, index) => (
              <div key={index} className="glass rounded-2xl p-6 floating">
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-gradient mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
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
              Choose Your Industry
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get started with industry-specific analytics that understand your business
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-strong rounded-2xl p-8 floating hover:glow transition-all duration-500 group"
              >
                <div className={`p-4 rounded-xl bg-gradient-to-r ${industry.color}/20 group-hover:${industry.color}/30 transition-colors w-fit mb-6`}>
                  <industry.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-semibold mb-4 group-hover:text-primary transition-colors">
                  {industry.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {industry.description}
                </p>

                <div className="space-y-2 mb-6">
                  {industry.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3" />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  {industry.metrics.map((metric, idx) => (
                    <div key={idx} className="text-sm font-medium text-primary">
                      {metric}
                    </div>
                  ))}
                </div>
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
            <BarChart3 className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Don't See Your Industry?
              <br />
              <span className="text-gradient">We'll Build It for You</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Our platform is flexible enough to adapt to any industry. Contact us to discuss 
              custom solutions for your specific business needs.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="text-lg px-8 py-6 glow" asChild>
                <Link to="/register">
                  Start Custom Solution
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 glass" asChild>
                <Link to="/about">
                  Contact Sales
                </Link>
              </Button>
            </div>
            
            <div className="mt-6 text-sm text-muted-foreground">
              Custom setup • Dedicated support • Enterprise features
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
