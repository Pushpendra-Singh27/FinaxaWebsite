import { DollarSign, TrendingUp, Shield } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: DollarSign,
    title: 'Wealth Management',
    description: 'Tailored solutions for your financial goals and risk tolerance.',
  },
  {
    icon: TrendingUp,
    title: 'Investment Planning',
    description: 'Strategic planning to grow your assets long-term.',
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description: 'Comprehensive protection for your financial future.',
  },
];

export default function ServicesPreview() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {services.map((service, index) => (
        <AnimatedSection 
          key={index}
          delay={index * 0.1}
          className="bg-card p-6 rounded-lg border border-border/50 hover:shadow-sm transition-all"
        >
          <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
            <service.icon className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
          <p className="text-sm text-muted-foreground mb-3">{service.description}</p>
          <Link 
            to="/services" 
            className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
            aria-label={`Learn more about ${service.title}`}
          >
            Learn more
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </Link>
        </AnimatedSection>
      ))}
    </div>
  );
}
