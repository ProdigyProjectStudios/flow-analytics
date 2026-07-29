import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, BarChart3, TrendingUp, Users, Zap, Shield, Globe, Star, Quote, Award, CheckCircle, Building, Users2 } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';
import VideoTestimonials from '@/components/VideoTestimonials';
import { BackgroundGradientAnimation } from '@/components/ui/background-gradient-animation';
import { memo, useMemo, useEffect, useCallback, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Brain } from 'lucide-react';

// Ultra-optimized animation variants with GPU acceleration
const createAnimationVariants = (shouldReduceMotion: boolean) => ({
  fadeInUp: {},
  fadeIn: {},
  scaleIn: {},
  hoverLift: {}
});

// Memoize static data
const features = [
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    description: "Monitor your metrics as they happen with live data visualization and instant insights.",
    gradient: "from-blue-500 to-cyan-400"
  },
  {
    icon: Brain,
    title: "AI-Powered Insights",
    description: "Get intelligent recommendations and predictions powered by advanced machine learning.",
    gradient: "from-purple-500 to-pink-400"
  },
  {
    icon: Globe,
    title: "White-Label Platform",
    description: "Completely customize and brand the platform as your own with full white-labeling.",
    gradient: "from-green-500 to-emerald-400"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and SOC 2 compliance ensure your data stays protected.",
    gradient: "from-orange-500 to-red-400"
  }
];

const stats = [
  { value: "500M+", label: "Data Points Processed" },
  { value: "<100ms", label: "Average Response Time" },
  { value: "99.9%", label: "Uptime Guarantee" },
  { value: "50+", label: "Platform Integrations" }
];

const MemoizedFeatureCard = memo(({ feature, index }: { feature: any; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    viewport={{ once: true }}
  >
    <Card className="group hover:shadow-xl transition-all duration-300 border-border/50 bg-card/50 backdrop-blur-sm h-full">
      <CardContent className="p-6">
        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.gradient} mb-4 group-hover:scale-110 transition-transform duration-300`}>
          <feature.icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
      </CardContent>
    </Card>
  </motion.div>
));

const Home = memo(() => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const variants = useMemo(() => createAnimationVariants(shouldReduceMotion ?? false), [shouldReduceMotion]);

  const testimonials = useMemo(() => [
    {
      quote: "Flow Analytics transformed how we report to clients. The white-label features are incredible.",
      author: "Sarah Chen",
      role: "Agency Owner",
      company: "Digital Growth Co."
    },
    {
      quote: "The AI insights have helped us increase client ROI by 40% on average. Game-changing platform.",
      author: "Marcus Rodriguez",
      role: "Marketing Director", 
      company: "Scale Marketing"
    },
    {
      quote: "Finally, an analytics platform that our clients actually love to use. The customization is perfect.",
      author: "Emily Watson",
      role: "Founder",
      company: "Watson Analytics"
    }
  ], []);

  const handleVideoPlay = useCallback(() => {
    setIsVideoPlaying(true);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    const testimonialTimer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    // Enable hardware acceleration for the document
    document.documentElement.style.transform = 'translateZ(0)';
    document.documentElement.style.willChange = 'transform';

    return () => {
      clearTimeout(timer);
      clearInterval(testimonialTimer);
      document.documentElement.style.transform = '';
      document.documentElement.style.willChange = '';
    };
  }, [testimonials.length]);

  // Memoized chart data to prevent recalculations
  const chartData = useMemo(() => [40, 60, 30, 80, 50, 90, 70, 85, 65, 95, 75, 60], []);

  // Memoized stats to prevent recalculations
  const memoizedStats = useMemo(() => [
    { label: 'Total Users', value: '24,651', change: '+12.5%', icon: TrendingUp, color: 'text-green-400' },
    { label: 'Revenue', value: '$89,432', change: '+8.3%', icon: BarChart3, color: 'text-blue-400' },
    { label: 'Conversion', value: '3.8%', change: '+0.9%', icon: Users, color: 'text-purple-400' }
  ], []);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading Flow Analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden will-change-transform transform-gpu">
      <ParticleBackground />

      {/* Optimized background with reduced complexity */}
      <div className="absolute inset-0 z-0 will-change-auto">
        <div className="absolute top-32 right-1/4 w-32 h-20 opacity-5 will-change-auto">
          <div className="w-full h-full bg-gradient-to-r from-blue-400 to-transparent transform rotate-12"></div>
        </div>
        <div className="absolute bottom-32 left-1/4 w-24 h-16 opacity-5 will-change-auto">
          <div className="w-full h-full bg-gradient-to-r from-cyan-400 to-transparent transform -rotate-12"></div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-8 pb-20 px-4 overflow-hidden">
        <BackgroundGradientAnimation
          size="large"
          className="min-h-screen"
          containerClassName="absolute inset-0"
          blendingValue="overlay"
          interactive={true}
        />
        <div className="container mx-auto max-w-6xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm text-muted-foreground">
              <Zap className="w-4 h-4 text-accent" />
              <span>Flow Analytics Platform</span>
            </div>

            <motion.h1 
              {...variants.fadeInUp}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extralight tracking-tight mb-6 leading-[1.1] will-change-transform glow-blue"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-300 font-extralight">Flow</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-300 font-light">Analytics</span>
            </motion.h1>

            <motion.p 
              {...variants.fadeInUp}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-10 leading-snug will-change-transform font-light tracking-tight drop-shadow-[0_2px_12px_rgba(96,165,250,0.35)]"
            >
              <span className="text-cyan-300 font-medium">AI-powered analytics</span>{' '}
              that read your dashboards and turn raw metrics into{' '}
              <span className="text-white font-medium">clear, actionable decisions</span>
              <span className="text-cyan-300"> — in seconds.</span>
            </motion.p>

            <motion.div 
              {...variants.fadeInUp}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 will-change-transform"
            >
              <Link to="/register" className="inline-flex items-center justify-center text-lg px-8 h-14 rounded-md bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:bg-primary/90 transition-all">
                Start Your Success Story
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/dashboard" className="inline-flex items-center justify-center text-lg px-8 h-14 rounded-md border border-input bg-background/50 backdrop-blur hover:bg-accent hover:text-accent-foreground transition-all">
                View Demo
              </Link>
            </motion.div>
          </motion.div>

          {/* Clean Dashboard Preview */}
          <motion.div 
            className="relative max-w-6xl mx-auto will-change-transform"
            {...variants.fadeInUp}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* Main Dashboard */}
            <div className="glass-strong rounded-2xl p-6 mb-8 will-change-transform">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="text-xs text-muted-foreground">Flow Analytics Platform</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {memoizedStats.map((stat, index) => (
                  <motion.div 
                    key={stat.label}
                    className="glass rounded-lg p-4 transform-gpu"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: 0.1 + index * 0.05 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">{stat.label}</span>
                      <stat.icon className={`w-4 h-4 ${stat.color}`} />
                    </div>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className={`text-sm ${stat.color}`}>{stat.change}</div>
                  </motion.div>
                ))}
              </div>

              <motion.div 
                className="h-48 glass rounded-lg p-4 will-change-transform overflow-hidden"
                {...variants.fadeInUp}
                transition={{ duration: 0.3, delay: 0.6 }}
              >
                <div className="h-full flex flex-col">
                  <div className="flex items-center justify-between mb-2 flex-shrink-0">
                    <span className="text-sm font-medium">Analytics Overview</span>
                    <div className="flex gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                    </div>
                  </div>

                  {/* Quick Stats Row */}
                  <div className="grid grid-cols-3 gap-2 mb-3 flex-shrink-0">
                    <div className="text-center">
                      <div className="text-base font-bold text-primary">50K+</div>
                      <div className="text-xs text-muted-foreground">Page Views</div>
                    </div>
                    <div className="text-center">
                      <div className="text-base font-bold text-accent">1000+</div>
                      <div className="text-xs text-muted-foreground">Conversions</div>
                    </div>
                    <div className="text-center">
                      <div className="text-base font-bold text-cyan-400">3.8%</div>
                      <div className="text-xs text-muted-foreground">CVR</div>
                    </div>
                  </div>

                  {/* Optimized Chart */}
                  <div className="flex items-end justify-between gap-1 h-20 mb-2 flex-grow">
                    {chartData.map((height, i) => (
                      <motion.div 
                        key={i} 
                        className="flex-1 rounded-sm opacity-80 transform-gpu relative overflow-hidden min-w-0" 
                        style={{ height: `${height}%` }}
                        initial={{ scaleY: 0, transformOrigin: 'bottom' }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.3, delay: 0.1 + i * 0.01, ease: [0.4, 0, 0.2, 1] }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/60 to-primary/40"></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-accent/20 via-transparent to-transparent"></div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Performance Indicators */}
                  <div className="flex justify-between items-center text-xs flex-shrink-0">
                    <div className="flex items-center gap-1 text-green-400">
                      <TrendingUp className="w-3 h-3" />
                      <span className="hidden sm:inline">Revenue +12%</span>
                      <span className="sm:hidden">+12%</span>
                    </div>
                    <div className="flex items-center gap-1 text-blue-400">
                      <Users className="w-3 h-3" />
                      <span className="hidden sm:inline">Traffic +8%</span>
                      <span className="sm:hidden">+8%</span>
                    </div>
                    <div className="flex items-center gap-1 text-purple-400">
                      <BarChart3 className="w-3 h-3" />
                      <span className="hidden sm:inline">ROI 4.2x</span>
                      <span className="sm:hidden">4.2x</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Stats */}
      <section className="py-16 px-4 border-b border-border/10">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <motion.div 
                  className="text-4xl md:text-5xl font-bold text-primary mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  50K+
                </motion.div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="text-center">
                <motion.div 
                  className="text-4xl md:text-5xl font-bold text-accent mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  1000+
                </motion.div>
                <div className="text-sm text-muted-foreground">Agencies</div>
              </div>
              <div className="text-center">
                <motion.div 
                  className="text-4xl md:text-5xl font-bold text-cyan-400 mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  99.9%
                </motion.div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
              <div className="text-center">
                <motion.div 
                  className="text-4xl md:text-5xl font-bold text-purple-400 mb-2"
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  4.9★
                </motion.div>
                <div className="text-sm text-muted-foreground">Rating</div>
              </div>
            </div>
          </motion.div>

          {/* Customer Logos */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-8">Trusted by leading agencies worldwide</p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
              {[
                'TechCorp', 'DataFlow', 'Flow Analytics', 'CloudSync', 'MetricsHub', 'InsightLab'
              ].map((company, index) => (
                <div 
                  key={index}
                  className="text-lg font-semibold text-muted-foreground hover:text-foreground transition-colors duration-300"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <VideoTestimonials />

      {/* Trust & Security */}
      <section className="py-20 px-4 bg-gradient-to-b from-background to-background/50 relative">
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Enterprise-grade security
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Your data security is our top priority. We maintain the highest standards of compliance and protection.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "SOC 2 Type II",
                description: "Audited security controls",
                color: "text-green-400"
              },
              {
                icon: CheckCircle,
                title: "GDPR Compliant",
                description: "European data protection",
                color: "text-blue-400"
              },
              {
                icon: Award,
                title: "ISO 27001",
                description: "Information security management",
                color: "text-purple-400"
              },
              {
                icon: Building,
                title: "Enterprise SSO",
                description: "SAML & OIDC support",
                color: "text-cyan-400"
              }
            ].map((trust, index) => (
              <motion.div 
                key={index}
                className="glass rounded-xl p-6 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <trust.icon className={`w-12 h-12 mx-auto mb-4 ${trust.color}`} />
                <h3 className="font-semibold mb-2">{trust.title}</h3>
                <p className="text-sm text-muted-foreground">{trust.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-20 px-4 relative">
        <div className="container mx-auto max-w-6xl text-center relative z-10">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6 text-gradient"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Everything you need
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            From real-time data visualization to automated reporting, 
            we've built Flow Analytics - the most comprehensive platform for modern agencies.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <MemoizedFeatureCard key={feature.title} feature={feature} index={index} />
              ))}
            </div>

          <motion.div 
            className="mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link to="/features" className="inline-block">
              <Button size="lg" variant="outline" className="glass hover:glow transition-all duration-300">
                View All Features
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 relative">
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.div 
            className="relative z-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gradient">
              Ready to transform your analytics?
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Join thousands of agencies already using Flow Analytics to deliver better insights, 
              save time, and grow their business.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link to="/register" className="inline-block">
                <Button size="lg" className="text-lg px-8 py-6 glow w-full sm:w-auto">
                  Start Free 14-Day Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/pricing" className="inline-block">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 glass w-full sm:w-auto">
                  View Pricing
                </Button>
              </Link>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span>Setup in 5 minutes</span>
              </div>
            </div>
          </motion.div>

          {/* Background Elements */}
          <div className="absolute inset-0 overflow-hidden opacity-20">
            <div className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-primary rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-gradient-accent rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* More Sections Here */}
    </div>
  );
});

Home.displayName = 'Home';

export default Home;