import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ImageCarousel } from '@/components/ui/ImageCarousel';
import { useInView } from 'react-intersection-observer';

// Hero content with different text for each slide
const heroContent = [
  {
    title: 'Grow Your Wealth with',
    highlight: 'Confidence',
    subtitle: 'Expert financial guidance tailored to your unique goals',
    buttonText: 'Get Started',
    image: '/images/hero/hero-1.jpg'
  },
  {
    title: 'Smart Investments',
    highlight: 'Designed for You',
    subtitle: 'Personalized investment strategies for optimal growth',
    buttonText: 'Learn More',
    image: '/images/hero/hero-2.jpg'
  },
  {
    title: 'Secure Your',
    highlight: 'Financial Future',
    subtitle: 'Comprehensive planning for long-term prosperity',
    buttonText: 'Start Planning',
    image: '/images/hero/hero-3.jpg'
  },
];

interface HeroProps {
  onOpenPopup?: () => void;
}

const Hero = ({ onOpenPopup }: HeroProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [ref] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const handleDotClick = (index: number) => {
    setCurrentSlide(index);
  };

  const handleSlideChange = (index: number) => {
    setCurrentSlide(index);
  };
  
  // Get current slide content
  const currentContent = heroContent[currentSlide] || heroContent[0];

  return (
    <section className="relative h-screen flex items-center overflow-hidden" ref={ref}>
      {/* Background with frosted glass carousel */}
      <div className="absolute inset-0 z-0">
        <ImageCarousel 
          images={heroContent.map(item => item.image)}
          interval={6000}
          className="h-full w-full"
          showDots={false}
          showFocusZone={false}
          onSlideChange={handleSlideChange}
        />
        <div className="absolute inset-0 bg-foreground/20 backdrop-blur-[1px]" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 h-full flex items-center">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <motion.span 
                className="inline-block px-4 py-1.5 text-sm font-medium bg-primary/10 text-primary rounded-full mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Smart Wealth Management
              </motion.span>

              <motion.h1 
                className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                key={`title-${currentSlide}`}
              >
                {currentContent.title}{' '}
                <motion.span 
                  className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-400"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  key={`highlight-${currentSlide}`}
                >
                  {currentContent.highlight}
                </motion.span>
              </motion.h1>

              <motion.p 
                className="text-lg md:text-xl text-muted-foreground max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                key={`subtitle-${currentSlide}`}
              >
                {currentContent.subtitle}
              </motion.p>

              <motion.div 
                className="flex flex-wrap gap-4 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Button 
                  className="group bg-primary hover:bg-primary/90 text-primary-foreground" 
                  size="lg"
                  onClick={onOpenPopup}
                >
                  {currentContent.buttonText}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Button 
                  variant="outline" 
                  size="lg"
                  className="group border-2 border-foreground/20 hover:border-primary/50"
                >
                  Learn More
                  <Play className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {heroContent.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-primary w-8' : 'bg-muted-foreground/30 w-3'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
