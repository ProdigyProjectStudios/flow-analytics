
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShoppingCart, TrendingUp, Users, DollarSign, BarChart3, Zap, ArrowRight } from 'lucide-react';

export default function EcommerceLanding() {
  const features = [
    {
      icon: ShoppingCart,
      title: "Revenue Attribution",
      description: "Track every dollar from first touch to final purchase across all channels"
    },
    {
      icon: TrendingUp,
      title: "Customer Journey Analytics",
      description: "Visualize complete customer paths and optimize conversion funnels"
    },
    {
      icon: Users,
      title: "Cohort Analysis",
      description: "Understand customer lifetime value and retention patterns"
    },
    {
      icon: DollarSign,
      title: "ROI Optimization",
      description: "Identify your most profitable channels and campaigns instantly"
    }
  ];

  const metrics = [
    { value: "35%", label: "Average Revenue Increase" },
    { value: "60%", label: "Time Saved on Reporting" },
    { value: "2.4x", label: "ROAS Improvement" },
    { value: "99%", label: "Client Retention Rate" }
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
              <ShoppingCart className="w-4 h-4 text-accent" />
              <span>E-commerce Analytics Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight premium-font glow-blue">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-300">Scale Your</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-300">E-commerce Agency</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              Purpose-built analytics for e-commerce agencies. Track attribution, optimize funnels, 
              and prove ROI with automated reporting that scales with your client base.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Button size="lg" className="text-lg px-8 py-6 glow" asChild>
                <Link to="/register">
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 glass" asChild>
                <Link to="/dashboard">
                  View E-commerce Demo
                </Link>
              </Button>
            </div>
          </motion.div>
          
          {/* Metrics */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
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
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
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
              Built for E-commerce Success
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to grow your e-commerce clients and scale your agency
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-strong rounded-2xl p-8 floating hover:glow transition-all duration-500 group"
              >
                <div className="p-3 rounded-xl bg-gradient-primary/20 group-hover:bg-gradient-primary/30 transition-colors w-fit mb-6">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                
                <h3 className="text-xl font-semibold mb-4 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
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
            <Zap className="w-16 h-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Supercharge Your
              <br />
              <span className="text-gradient">E-commerce Analytics?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join 500+ e-commerce agencies using Flow Analytics to deliver better results 
              and scale their business faster.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
            
            <div className="mt-6 text-sm text-muted-foreground">
              Setup in 5 minutes • 14-day free trial • Cancel anytime
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
