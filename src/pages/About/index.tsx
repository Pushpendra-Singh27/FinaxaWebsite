import { motion, useScroll, useSpring } from 'framer-motion';
import { Users, Award, BarChart3, Check, ArrowRight } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const stats = [
  { value: '15+', label: 'Years Experience', icon: Award },
  { value: '10K+', label: 'Happy Clients', icon: Users },
  { value: '98%', label: 'Success Rate', icon: BarChart3 },
];

const values = [
  {
    title: 'Integrity',
    description: 'We uphold the highest standards of integrity in all of our actions.'
  },
  {
    title: 'Excellence',
    description: 'We are committed to excellence in everything we do.'
  },
  {
    title: 'Client Focus',
    description: 'We put our clients at the center of everything we do.'
  },
  {
    title: 'Innovation',
    description: 'We embrace innovation to deliver better solutions.'
  },
  {
    title: 'Teamwork',
    description: 'We work together to achieve extraordinary results.'
  },
  {
    title: 'Responsibility',
    description: 'We take responsibility for our actions and their impact.'
  }
];

export default function AboutPage() {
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
      
      <main>
        {/* Hero Section */}
        <section className="relative py-28 bg-gradient-to-r from-primary/5 to-primary/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <AnimatedSection>
                <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full mb-4">
                  About Us
                </span>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                  Your Trusted Partner in <span className="text-primary">Financial Excellence</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  At Celestia Capitals, we're committed to helping you achieve your financial goals through expert guidance and personalized strategies.
                </p>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <AnimatedSection>
                <div className="relative rounded-2xl overflow-hidden aspect-video bg-muted">
                  <img 
                    src="/images/about-1.jpg" 
                    alt="Our Team" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </AnimatedSection>
              
              <AnimatedSection delay={0.1}>
                <span className="text-sm font-medium text-primary">Our Story</span>
                <h2 className="text-3xl font-bold tracking-tight mt-2 mb-6">
                  Over a Decade of Financial Excellence
                </h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Founded in 2010, Celestia Capitals has grown from a small financial advisory firm to a trusted partner for individuals and businesses seeking comprehensive wealth management solutions.
                  </p>
                  <p>
                    Our journey has been guided by a simple principle: to provide transparent, client-focused financial services that make a real difference in people's lives.
                  </p>
                  <p>
                    Today, we're proud to serve thousands of clients across the country, helping them navigate the complexities of wealth management and achieve their financial aspirations.
                  </p>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <AnimatedSection 
                    key={index}
                    delay={index * 0.1}
                    className="text-center p-8 bg-background rounded-xl shadow-sm"
                  >
                    <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="text-4xl font-bold text-foreground mb-2">{stat.value}</div>
                    <div className="text-muted-foreground">{stat.label}</div>
                  </AnimatedSection>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-sm font-medium text-primary">Our Values</span>
              <h2 className="text-3xl font-bold tracking-tight mt-2 mb-6">
                Guiding Principles That Define Us
              </h2>
              <p className="text-muted-foreground">
                Our core values are the foundation of everything we do, ensuring we deliver exceptional service and results for our clients.
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <AnimatedSection 
                  key={index}
                  delay={index * 0.1}
                  className="p-6 bg-card rounded-xl border border-border/50 hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-sm font-medium text-primary">Our Team</span>
              <h2 className="text-3xl font-bold tracking-tight mt-2 mb-6">
                Meet Our Expert Advisors
              </h2>
              <p className="text-muted-foreground">
                Our team of certified financial advisors brings together decades of experience and a shared passion for helping clients succeed.
              </p>
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((_, index) => (
                <AnimatedSection 
                  key={index}
                  delay={index * 0.1}
                  className="group"
                >
                  <div className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className="h-64 bg-muted relative overflow-hidden">
                      <img 
                        src={`/images/team-${index + 1}.jpg`} 
                        alt={`Team Member ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                        <div>
                          <h3 className="text-white font-semibold text-lg">John Doe</h3>
                          <p className="text-muted-foreground text-sm">Senior Financial Advisor</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection className="text-center mt-16">
              <Button asChild variant="outline" className="group">
                <Link to="/team">
                  View Full Team
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </AnimatedSection>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary/5">
          <div className="container mx-auto px-4 text-center">
            <AnimatedSection className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
                Ready to Start Your Financial Journey?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Schedule a free consultation with one of our financial advisors to discuss how we can help you achieve your financial goals.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" className="px-8">
                  Book a Free Consultation
                </Button>
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </section>
      </main>
    </div>
  );
}
