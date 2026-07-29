import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Target, 
  Award, 
  Globe, 
  Linkedin, 
  Twitter, 
  Github,
  ArrowRight,
  Heart,
  Coffee,
  Lightbulb,
  Rocket
} from 'lucide-react';

const team = [
  {
    name: "Sarah Chen",
    role: "CEO & Co-founder",
    bio: "Former VP of Analytics at DataCorp. 10+ years building analytics solutions for Fortune 500 companies.",
    avatar: "SC",
    color: "bg-purple-500",
    social: {
      linkedin: "#",
      twitter: "#"
    }
  },
  {
    name: "Marcus Rodriguez",
    role: "CTO & Co-founder",
    bio: "Ex-Google engineer specializing in real-time data processing and machine learning infrastructure.",
    avatar: "MR",
    color: "bg-blue-500",
    social: {
      linkedin: "#",
      github: "#"
    }
  },
  {
    name: "Emily Watson",
    role: "Head of Product",
    bio: "Product strategist with expertise in UX design and user research. Previously at Stripe and Figma.",
    avatar: "EW",
    color: "bg-green-500",
    social: {
      linkedin: "#",
      twitter: "#"
    }
  },
  {
    name: "David Kim",
    role: "Head of Engineering",
    bio: "Full-stack architect passionate about scalable systems and developer experience. 8+ years at AWS.",
    avatar: "DK",
    color: "bg-orange-500",
    social: {
      linkedin: "#",
      github: "#"
    }
  },
  {
    name: "Lisa Thompson",
    role: "Head of Customer Success",
    bio: "Customer advocate ensuring our users achieve their goals. Former solutions architect at Salesforce.",
    avatar: "LT",
    color: "bg-pink-500",
    social: {
      linkedin: "#",
      twitter: "#"
    }
  },
  {
    name: "Alex Patel",
    role: "Lead Data Scientist",
    bio: "ML expert focused on predictive analytics and AI-driven insights. PhD in Computer Science from MIT.",
    avatar: "AP",
    color: "bg-cyan-500",
    social: {
      linkedin: "#",
      github: "#"
    }
  }
];

const stats = [
  { value: "500+", label: "Happy Agencies", icon: Users },
  { value: "50M+", label: "Data Points Processed", icon: Target },
  { value: "99.9%", label: "Uptime SLA", icon: Award },
  { value: "40+", label: "Countries Served", icon: Globe }
];

const values = [
  {
    icon: Heart,
    title: "Customer Obsessed",
    description: "We put our customers at the center of everything we do, building features that solve real problems."
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "We're constantly pushing the boundaries of what's possible with data analytics and visualization."
  },
  {
    icon: Coffee,
    title: "Transparency",
    description: "We believe in open communication, honest feedback, and transparent business practices."
  },
  {
    icon: Rocket,
    title: "Move Fast",
    description: "We ship quickly, iterate rapidly, and learn from our mistakes to deliver value faster."
  }
];

export default function About() {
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
              <Users className="w-4 h-4 text-accent" />
              <span>Meet the Team</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight premium-font glow-blue">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-300">Building the Future</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-cyan-300">of Analytics</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              We're a passionate team of engineers, designers, and data scientists 
              on a mission to democratize advanced analytics for agencies worldwide.
            </p>
          </motion.div>
        </div>
      </section>
      
      {/* Stats */}
      <section className="pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="glass rounded-2xl p-6 text-center floating hover:glow transition-all duration-300"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Our Story */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
              Our Story
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-8 floating"
          >
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-lg leading-relaxed mb-6">
                Flow Analytics was born from a simple frustration: why was it so hard for agencies 
                to get actionable insights from their data? We saw talented marketers spending 
                hours in spreadsheets instead of optimizing campaigns.
              </p>
              
              <p className="text-lg leading-relaxed mb-6">
                Founded in 2021 by Sarah and Marcus, we started with a vision to build the 
                most intuitive and powerful platform specifically for agencies. 
                What began as a side project quickly grew into a full-fledged company.
              </p>
              
              <p className="text-lg leading-relaxed">
                Today, we're proud to serve over 500 agencies worldwide, processing millions 
                of data points daily and helping our customers make better decisions faster. 
                But we're just getting started.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Team */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
              Meet the Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're a diverse group of problem solvers, united by our passion for 
              turning complex data into simple, actionable insights.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="glass-strong rounded-2xl p-6 floating hover:glow transition-all duration-300"
              >
                <div className="text-center mb-6">
                  <div className={`w-20 h-20 rounded-2xl ${member.color} flex items-center justify-center text-white text-xl font-bold mx-auto mb-4`}>
                    {member.avatar}
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </div>
                
                <div className="flex justify-center gap-3">
                  {member.social.linkedin && (
                    <a 
                      href={member.social.linkedin}
                      className="p-2 glass rounded-lg hover:glow-cyan transition-all duration-300"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  {member.social.twitter && (
                    <a 
                      href={member.social.twitter}
                      className="p-2 glass rounded-lg hover:glow-cyan transition-all duration-300"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                  )}
                  {member.social.github && (
                    <a 
                      href={member.social.github}
                      className="p-2 glass rounded-lg hover:glow-purple transition-all duration-300"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Values */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gradient">
              Our Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The principles that guide everything we do and help us build 
              products that truly make a difference.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                className="glass-strong rounded-2xl p-8 floating hover:glow transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-gradient-primary/20">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                </div>
                
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 floating"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Join Our
              <br />
              <span className="text-gradient">Analytics Revolution?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Whether you're looking to transform your agency's analytics or 
              want to join our team, we'd love to hear from you.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="text-lg px-8 py-6 glow" asChild>
                <Link to="/register">
                  Start Your Journey
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 glass" asChild>
                <a href="mailto:careers@analyticspro.com">
                  Join Our Team
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}