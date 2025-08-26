import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import About from '@/components/sections/About';
import Testimonials from '@/components/sections/Testimonials';
import CallToAction from '@/components/sections/CallToAction';
import { AnimatedBackground } from '@/components/AnimatedBackground';
import { BookMeetingPopup } from '@/components/BookMeetingPopup';
import { InvestmentProducts } from '@/components/InvestmentProducts';
import { ImageBackgroundSection } from '@/components/ImageBackgroundSection';
import { AboutSection } from '@/components/AboutSection';
import { FeaturesSection } from '@/components/FeaturesSection';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { HowItWorks } from '@/components/HowItWorks';
import { Footer } from '@/components/Footer';

const Home = () => {
  const [showPopup, setShowPopup] = useState(false);
  
  // Debug popup state changes
  useEffect(() => {
    console.log('Popup state changed to:', showPopup);
  }, [showPopup]);

  useEffect(() => {
    // Add scroll-triggered animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll('.fade-in-up, .scale-on-scroll');
    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Apply dark mode class on initial load if needed
    const theme = localStorage.getItem('theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    console.log('Home component mounted, setting up popup timer...');
    
    // Test if sections exist
    setTimeout(() => {
      const sections = ['#hero', '#products', '#about', '#analytics', '#how-it-works'];
      sections.forEach(sectionId => {
        const element = document.querySelector(sectionId);
        console.log(`Section ${sectionId}:`, !!element);
      });
    }, 1000);
    
    // Check if popup has been shown before
    let hasShownPopup = false;
    try {
      hasShownPopup = localStorage.getItem('popupShown') === 'true';
      console.log('localStorage check result:', hasShownPopup);
    } catch (error) {
      console.log('localStorage not available, showing popup anyway');
    }
    
    // For testing, always show popup regardless of localStorage
    console.log('Setting up popup timer for 13 seconds...');
    const timer = setTimeout(() => {
      console.log('Popup timer triggered, showing popup...');
      setShowPopup(true);
      try {
        localStorage.setItem('popupShown', 'true');
        console.log('Saved to localStorage successfully');
      } catch (error) {
        console.log('Could not save to localStorage');
      }
    }, 13000); // 13 seconds
    // For testing on mobile, you can temporarily change to 5000 (5 seconds)
    
    console.log('Timer set with ID:', timer);
    return () => {
      console.log('Cleaning up timer...');
      clearTimeout(timer);
    };
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Add smooth scrolling for anchor links
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLAnchorElement;
      if (target.matches('a[href^="#"]')) {
        e.preventDefault();
        const id = target.getAttribute('href');
        if (!id) return;
        
        const element = document.querySelector(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          // Update URL without page reload
          window.history.pushState({}, '', id);
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <AnimatedBackground>
      <BookMeetingPopup open={showPopup} onClose={() => setShowPopup(false)} />
      <div className="relative">
        {/* Progress bar */}
        <motion.div 
          className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-left"
          style={{ scaleX }}
        />

        <div className="min-h-screen flex flex-col">
          <main className="flex-grow bg-background overflow-x-hidden">
            <section id="hero">
              <Hero onOpenPopup={() => setShowPopup(true)} />
            </section>
            <section id="products">
              <InvestmentProducts onOpenPopup={() => setShowPopup(true)} />
            </section>
            <section id="about">
              <ImageBackgroundSection className="py-20">
                <div className="container mx-auto px-4">
                  <AboutSection />
                </div>
              </ImageBackgroundSection>
            </section>
            <section id="analytics">
              <FeaturesSection />
            </section>
            <section id="how-it-works">
              <WhyChooseUs onOpenPopup={() => setShowPopup(true)} />
              <HowItWorks onOpenPopup={() => setShowPopup(true)} />
            </section>
            <section id="new-sections">
              <Hero />
              <Services />
              <About />
              <Testimonials />
              <CallToAction />
            </section>
          </main>
          <Footer />
        </div>
      </div>
    </AnimatedBackground>
  );
};

export default Home;