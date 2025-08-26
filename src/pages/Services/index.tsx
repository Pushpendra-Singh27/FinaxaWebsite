import { motion, useScroll, useSpring } from 'framer-motion';
import { DollarSign, TrendingUp, Shield, PieChart, Target, BarChart2, Clock, Users, BarChart3 } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { Button } from '@/components/ui/button';

const services = [
  {
    icon: DollarSign,
    title: 'Wealth Management',
    description: 'Comprehensive wealth management solutions tailored to your financial goals and risk tolerance.',
    features: [
      'Personalized investment strategies',
      'Portfolio management',
      'Retirement planning',
      'Estate planning',
      'Tax optimization'
    ]
  },
  {
    icon: TrendingUp,
    title: 'Investment Planning',
    description: 'Strategic investment planning to grow your assets and achieve long-term financial success.',
    features: [
      'Goal-based investing',
      'Asset allocation',
      'Diversification strategies',
      'Market analysis',
      'Performance tracking'
    ]
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description: 'Protect your assets with our comprehensive risk assessment and management strategies.',
    features: [
      'Risk assessment',
      'Insurance planning',
      'Asset protection',
      'Emergency fund planning',
      'Liability management'
    ]
  },
  {
    icon: PieChart,
    title: 'Retirement Planning',
    description: 'Plan for a secure and comfortable retirement with our expert guidance.',
    features: [
      'Retirement income planning',
      'Social security optimization',
      'Pension planning',
      'Withdrawal strategies',
      'Healthcare planning'
    ]
  },
  {
    icon: Target,
    title: 'Goal-Based Investing',
    description: 'Invest with purpose by aligning your portfolio with your specific financial objectives.',
    features: [
      'Goal identification',
      'Time horizon planning',
      'Risk assessment',
      'Portfolio construction',
      'Progress monitoring'
    ]
  },
  {
    icon: BarChart2,
    title: 'Market Analysis',
    description: 'Stay ahead with our in-depth market research and investment insights.',
    features: [
      'Market trends analysis',
      'Economic indicators',
      'Sector analysis',
      'Investment research',
      'Performance reporting'
    ]
  }
];

const stats = [
  { value: '15+', label: 'Years Experience', icon: Clock },
  { value: '10K+', label: 'Happy Clients', icon: Users },
  { value: '98%', label: 'Success Rate', icon: BarChart3 },
];

export default function ServicesPage() {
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
            <div className="max-w-3xl mx-auto text-center">
              <AnimatedSection>
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                  Our <span className="text-primary">Services</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  Comprehensive financial solutions tailored to your unique needs and goals.
                </p>
              </AnimatedSection>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <AnimatedSection 
                  key={index}
                  delay={index * 0.1}
                  className="group"
                >
                  <div className="h-full flex flex-col bg-card p-8 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-border/50 hover:border-primary/20">
                    <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-primary/10 text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                      <service.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    
                    <div className="mt-auto">
                      <h4 className="font-medium mb-3">What's included:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-start">
                            <svg className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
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

        {/* CTA Section */}
        <section className="py-20 bg-primary/5">
          <div className="container mx-auto px-4 text-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Schedule a free consultation with one of our financial advisors to discuss how we can help you achieve your financial goals.
              </p>
              <Button size="lg" className="px-8">
                Book a Free Consultation
              </Button>
            </AnimatedSection>
          </div>
        </section>
      </main>
    </div>
  );
}
