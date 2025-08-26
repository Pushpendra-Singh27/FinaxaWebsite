import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Shield, PieChart, Target, BarChart2 } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const services = [
  {
    icon: DollarSign,
    title: 'Wealth Management',
    description: 'Comprehensive wealth management solutions tailored to your financial goals and risk tolerance.',
  },
  {
    icon: TrendingUp,
    title: 'Investment Planning',
    description: 'Strategic investment planning to grow your assets and achieve long-term financial success.',
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description: 'Protect your assets with our comprehensive risk assessment and management strategies.',
  },
  {
    icon: PieChart,
    title: 'Retirement Planning',
    description: 'Plan for a secure and comfortable retirement with our expert guidance.',
  },
  {
    icon: Target,
    title: 'Goal-Based Investing',
    description: 'Invest with purpose by aligning your portfolio with your specific financial objectives.',
  },
  {
    icon: BarChart2,
    title: 'Market Analysis',
    description: 'Stay ahead with our in-depth market research and investment insights.',
  },
];

const Services = () => {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Comprehensive Financial Solutions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We offer a wide range of financial services to help you achieve your goals and secure your financial future.
          </p>
        </AnimatedSection>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={item}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 group">
                <CardHeader>
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/10 text-primary mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <AnimatedSection className="text-center mt-16" delay={0.3}>
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
            View All Services
          </button>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Services;
