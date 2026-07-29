import { motion } from 'framer-motion';
import { Star, Quote, TrendingUp, Users, DollarSign, Clock } from 'lucide-react';
import { testimonials } from '@/data/socialProof';

interface TestimonialCardProps {
  testimonial: typeof testimonials[0];
  index: number;
}

const TestimonialCard = ({ testimonial, index }: TestimonialCardProps) => {
  return (
    <motion.div
      className="glass rounded-2xl p-8 floating relative overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-50" />
      
      <div className="relative z-10">
        {/* Quote Icon */}
        <Quote className="w-8 h-8 text-primary mb-4 opacity-60" />
        
        {/* Testimonial Text */}
        <p className="text-foreground mb-6 leading-relaxed text-lg">
          "{testimonial.quote}"
        </p>
        
        {/* Rating */}
        <div className="flex gap-1 mb-6">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
          ))}
        </div>
        
        {/* Results Metrics */}
        <div className="grid grid-cols-3 gap-3 mb-6 p-4 glass-strong rounded-xl">
          {Object.entries(testimonial.results).slice(0, 3).map(([key, value], i) => (
            <div key={key} className="text-center">
              <div className="text-lg font-bold text-primary mb-1">{value}</div>
              <div className="text-xs text-muted-foreground capitalize">
                {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
              </div>
            </div>
          ))}
        </div>
        
        {/* Author Info */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-semibold">
            {testimonial.avatar}
          </div>
          <div>
            <div className="font-semibold text-foreground">{testimonial.author}</div>
            <div className="text-sm text-muted-foreground">{testimonial.role}</div>
            <div className="text-xs text-primary font-medium">{testimonial.company}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function TestimonialsSection() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            What our customers say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it - see what industry leaders are saying about AnalyticsPro
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.slice(0, 6).map((testimonial, index) => (
            <TestimonialCard
              key={index}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* Summary Stats */}
        <motion.div
          className="glass-strong rounded-3xl p-8 md:p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-gradient">
            Average Customer Results
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex items-center justify-center mb-3">
                <Clock className="w-8 h-8 text-blue-400" />
              </div>
              <div className="text-3xl font-bold text-blue-400 mb-2">75%</div>
              <div className="text-sm text-muted-foreground">Time Saved</div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-3">
                <Users className="w-8 h-8 text-green-400" />
              </div>
              <div className="text-3xl font-bold text-green-400 mb-2">45%</div>
              <div className="text-sm text-muted-foreground">Client Retention</div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-3">
                <DollarSign className="w-8 h-8 text-purple-400" />
              </div>
              <div className="text-3xl font-bold text-purple-400 mb-2">120%</div>
              <div className="text-sm text-muted-foreground">Revenue Growth</div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-3">
                <TrendingUp className="w-8 h-8 text-cyan-400" />
              </div>
              <div className="text-3xl font-bold text-cyan-400 mb-2">300%</div>
              <div className="text-sm text-muted-foreground">ROI Increase</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}