import { motion } from 'framer-motion';
import { ExternalLink, Award, Newspaper, Star } from 'lucide-react';
import { pressMentions, industryRecognition } from '@/data/socialProof';

export default function PressSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background/50 to-background">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm text-accent">
            <Award className="w-4 h-4" />
            <span>Industry Recognition</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Featured in the press
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See what industry experts and leading publications are saying about our platform
          </p>
        </motion.div>

        {/* Press Mentions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {pressMentions.map((mention, index) => (
            <motion.div
              key={index}
              className="glass rounded-2xl p-6 floating relative overflow-hidden group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Newspaper className="w-5 h-5 text-primary" />
                    <span className="font-semibold text-primary">{mention.publication}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{mention.date}</span>
                </div>
                
                <h3 className="font-bold text-lg mb-3 text-foreground group-hover:text-primary transition-colors">
                  {mention.headline}
                </h3>
                
                <p className="text-muted-foreground mb-4 italic">
                  "{mention.quote}"
                </p>
                
                <div className="flex items-center text-sm text-primary">
                  <span>Read full article</span>
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        {/* Awards and Recognition */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-gradient">
            Awards & Recognition
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industryRecognition.map((award, index) => (
              <motion.div
                key={index}
                className="glass rounded-xl p-6 text-center floating"
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex items-center justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                </div>
                
                <h4 className="font-semibold text-foreground mb-2">{award.award}</h4>
                <p className="text-sm text-primary mb-1">{award.organization}</p>
                <p className="text-xs text-muted-foreground">{award.category}</p>
                
                <div className="flex justify-center mt-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-yellow-400 fill-current" />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="glass-strong rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl mb-2">🏆</div>
                <div className="font-semibold mb-1">Industry Leader</div>
                <div className="text-sm text-muted-foreground">Recognized by G2, Capterra, and TrustRadius</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl mb-2">🔒</div>
                <div className="font-semibold mb-1">Enterprise Security</div>
                <div className="text-sm text-muted-foreground">SOC 2, GDPR, and ISO 27001 compliant</div>
              </div>
              
              <div className="text-center">
                <div className="text-4xl mb-2">🚀</div>
                <div className="font-semibold mb-1">Fastest Growing</div>
                <div className="text-sm text-muted-foreground">300% YoY growth in enterprise customers</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}