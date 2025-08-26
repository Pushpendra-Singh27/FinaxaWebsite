import { motion, useScroll, useSpring } from 'framer-motion';
import Hero from '@/components/sections/Hero';
import ServicesPreview from '@/components/sections/ServicesPreview';
import CallToAction from '@/components/sections/CallToAction';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-left"
        style={{ scaleX }}
      />
      
      <main className="space-y-24 md:space-y-32">
        {/* Hero Section */}
        <section className="relative">
          <Hero />
        </section>

        {/* Services Preview */}
        <section className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We offer comprehensive financial solutions tailored to your unique needs.
              Explore our full range of services to see how we can help you achieve your goals.
            </p>
          </div>
          <ServicesPreview />
          <div className="text-center mt-10">
            <Button asChild size="lg" className="gap-2">
              <a href="/services">
                View All Services
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                With years of experience and a client-first approach, we're committed to your financial success.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  title: 'Expert Advisors',
                  description: 'Our team of certified professionals brings extensive industry knowledge to help you make informed decisions.'
                },
                {
                  title: 'Personalized Approach',
                  description: 'We understand that every client is unique, so we tailor our strategies to your specific goals and needs.'
                },
                {
                  title: 'Proven Results',
                  description: 'Our track record speaks for itself with consistently satisfied clients and successful financial outcomes.'
                }
              ].map((item, index) => (
                <div key={index} className="bg-background p-6 rounded-lg shadow-sm border border-border/50">
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="container mx-auto px-4">
          <CallToAction />
        </section>
      </main>
    </div>
  );
}
