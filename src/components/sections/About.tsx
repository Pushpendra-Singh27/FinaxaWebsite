import { motion } from 'framer-motion';
import { Check, Award, Users, BarChart3 } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';

const stats = [
  { value: '15+', label: 'Years Experience', icon: Award },
  { value: '10K+', label: 'Happy Clients', icon: Users },
  { value: '98%', label: 'Success Rate', icon: BarChart3 },
];

const features = [
  'Personalized Investment Strategies',
  'Transparent Fee Structure',
  'Dedicated Financial Advisors',
  'Regular Portfolio Reviews',
  'Tax-Efficient Investing',
  'Retirement Planning',
];

const About = () => {
  return (
    <section className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <AnimatedSection className="relative" direction="left">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] w-full">
              <img
                src="/images/about-image.jpg"
                alt="Our Team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/5 mix-blend-multiply" />
            </div>
            
            {/* Experience badge */}
            <motion.div 
              className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-4xl font-bold">15+</div>
              <div className="text-sm">Years Experience</div>
            </motion.div>
          </AnimatedSection>

          {/* Right Column - Content */}
          <div>
            <AnimatedSection delay={0.1}>
              <span className="inline-block px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full mb-4">
                About Us
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
                Your Trusted Partner in Financial Growth
              </h2>
              <p className="text-muted-foreground mb-8">
                At Celestia Capitals, we believe in building lasting relationships based on trust, transparency, and 
                exceptional service. Our team of experienced financial advisors is dedicated to helping you navigate 
                the complexities of wealth management with confidence.
              </p>
            </AnimatedSection>

            {/* Features */}
            <AnimatedSection delay={0.2} className="mb-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Stats */}
            <AnimatedSection delay={0.3}>
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div 
                      key={index}
                      className="text-center p-4 bg-background rounded-xl"
                      whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </motion.div>
                  );
                })}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
