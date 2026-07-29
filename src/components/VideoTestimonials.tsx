import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Star, Quote, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "CEO, Digital Growth Agency",
    company: "DGA",
    avatar: "SC",
    rating: 5,
    quote: "Flow Analytics saved us 30+ hours per week on reporting. Game changer!",
    videoUrl: "#", // In real implementation, these would be actual video URLs
    thumbnail: "https://via.placeholder.com/400x225/1a1a1a/ffffff?text=Video+Testimonial"
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    role: "Director of Analytics",
    company: "GrowthCo",
    avatar: "MR",
    rating: 5,
    quote: "The white-label features helped us scale our agency to 50+ clients seamlessly.",
    videoUrl: "#",
    thumbnail: "https://via.placeholder.com/400x225/1a1a1a/ffffff?text=Video+Testimonial"
  },
  {
    id: 3,
    name: "Emily Johnson",
    role: "Head of Data",
    company: "Insight Partners",
    avatar: "EJ",
    rating: 5,
    quote: "ROI was immediate. Client satisfaction increased 40% with automated reports.",
    videoUrl: "#",
    thumbnail: "https://via.placeholder.com/400x225/1a1a1a/ffffff?text=Video+Testimonial"
  }
];

export default function VideoTestimonials() {
  const [activeVideo, setActiveVideo] = React.useState<number | null>(null);

  // Add error boundary protection
  try {
    return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Real Stories, Real Results
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear directly from agency owners who transformed their business with Flow Analytics
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass rounded-2xl overflow-hidden hover:glow transition-all duration-500"
            >
              {/* Video Thumbnail */}
              <div className="relative aspect-video bg-muted group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    size="lg"
                    className="rounded-full w-16 h-16 glow group-hover:scale-110 transition-transform"
                    onClick={() => setActiveVideo(activeVideo === testimonial.id ? null : testimonial.id)}
                  >
                    {activeVideo === testimonial.id ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6 ml-1" />
                    )}
                  </Button>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <Quote className="w-6 h-6 text-primary mb-4 opacity-60" />
                <p className="text-foreground mb-6 leading-relaxed">"{testimonial.quote}"</p>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    <div className="text-sm text-accent font-medium">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-lg text-muted-foreground mb-6">
            Ready to join these successful agencies?
          </p>
          <Button size="lg" className="glow" asChild>
              <Link to="/register">
                Start Your Success Story
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
        </motion.div>
      </div>
    </section>
  );
  } catch (error) {
    console.error('VideoTestimonials error:', error);
    return (
      <section className="py-20 bg-background/50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Customer Testimonials</h2>
            <p className="text-muted-foreground">Loading testimonials...</p>
          </div>
        </div>
      </section>
    );
  }
}