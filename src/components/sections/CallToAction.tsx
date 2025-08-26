import { motion } from 'framer-motion';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedSection from '@/components/ui/AnimatedSection';

const CallToAction = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary/5 to-primary/10 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              Ready to Transform Your Financial Future?
            </h2>
          </AnimatedSection>
          
          <AnimatedSection delay={0.1}>
            <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto">
              Join thousands of satisfied clients who trust us with their financial success. 
              Schedule a free consultation today and take the first step towards achieving your goals.
            </p>
          </AnimatedSection>

          <AnimatedSection 
            delay={0.2}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-12"
          >
            <Button className="group" size="lg">
              Get Started Free
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="group">
              Schedule a Call
              <Phone className="ml-2 h-4 w-4 group-hover:animate-pulse" />
            </Button>
          </AnimatedSection>

          <AnimatedSection 
            delay={0.3}
            className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-sm text-muted-foreground"
          >
            <div className="flex items-center">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary mr-2">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <div className="font-medium text-foreground">Call Us</div>
                <a href="tel:+15551234567" className="hover:text-primary transition-colors">
                  +1 (555) 123-4567
                </a>
              </div>
            </div>
            <div className="flex items-center">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary mr-2">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <div className="font-medium text-foreground">Email Us</div>
                <a href="mailto:info@celestiacapitals.com" className="hover:text-primary transition-colors">
                  info@celestiacapitals.com
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
