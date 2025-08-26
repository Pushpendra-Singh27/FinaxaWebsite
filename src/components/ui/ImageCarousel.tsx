import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

interface ImageCarouselProps {
  images: string[];
  interval?: number;
  className?: string;
  blurRadius?: number;
  clearRadius?: number;
  showDots?: boolean;
  showFocusZone?: boolean;
  onSlideChange?: (index: number) => void;
}

interface Position {
  x: number;
  y: number;
}

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '5%' : '-5%',
    opacity: 0,
    scale: 0.98,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1]
    }
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1]
    }
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-5%' : '5%',
    opacity: 0,
    scale: 1.02,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1]
    }
  }),
};

export function ImageCarousel({ 
  images, 
  interval = 5000, 
  className = '',
  blurRadius = 4,
  clearRadius = 150,
  showDots = true,
  showFocusZone = true,
  onSlideChange
}: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [direction, setDirection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>();
  const lastPosition = useRef<Position>({ x: 0, y: 0 });

  // Throttle mouse move updates with requestAnimationFrame
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        const rect = containerRef.current!.getBoundingClientRect();
        const newPosition = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        };
        
        // Only update if position changed significantly
        if (
          Math.abs(newPosition.x - lastPosition.current.x) > 5 ||
          Math.abs(newPosition.y - lastPosition.current.y) > 5
        ) {
          lastPosition.current = newPosition;
          setPosition(newPosition);
        }
        rafRef.current = undefined;
      });
    }
  }, []);

  // Handle window resize
  useEffect(() => {
    const updatePosition = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setPosition({
          x: rect.width / 2,
          y: rect.height / 2,
        });
      }
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, []);

  useEffect(() => {
    if (onSlideChange) {
      onSlideChange(currentIndex);
    }
  }, [currentIndex, onSlideChange]);

  useEffect(() => {
    if (interval <= 0) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, interval);
    
    return () => clearInterval(timer);
  }, [images.length, interval]);

  // Clean up RAF on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // Calculate the mask for the frosted glass effect with better performance
  const maskStyle = {
    '--mask-position-x': `${position.x}px`,
    '--mask-position-y': `${position.y}px`,
    '--blur-radius': `${blurRadius}px`,
    '--clear-radius': `${clearRadius}px`,
    '--gradient-stop': '95%', // More subtle gradient
    willChange: 'transform, opacity, -webkit-mask-image, mask-image',
  } as React.CSSProperties;

  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        // Reset position to center when mouse leaves
        if (containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect();
          setPosition({
            x: rect.width / 2,
            y: rect.height / 2,
          });
        }
      }}
    >
      <AnimatePresence mode="wait" custom={direction} initial={false}>
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          className="absolute inset-0 w-full h-full"
          aria-label={`Slide ${currentIndex + 1} of ${images.length}`}
        >
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{ 
              backgroundImage: `url(${images[currentIndex]})`,
              filter: 'blur(var(--blur-radius))',
              WebkitMaskImage: `radial-gradient(
                circle var(--clear-radius) at var(--mask-position-x, 50%) var(--mask-position-y, 50%),
                rgba(0,0,0,0) 0%,
                rgba(0,0,0,0) calc(var(--clear-radius) * 0.8),
                rgba(0,0,0,1) var(--gradient-stop, 95%)
              )`,
              maskImage: `radial-gradient(
                circle var(--clear-radius) at var(--mask-position-x, 50%) var(--mask-position-y, 50%),
                rgba(0,0,0,0) 0%,
                rgba(0,0,0,0) calc(var(--clear-radius) * 0.8),
                rgba(0,0,0,1) var(--gradient-stop, 95%)
              )`,
              transition: 'filter 0.4s cubic-bezier(0.4, 0, 0.2, 1), -webkit-mask-image 0.4s cubic-bezier(0.4, 0, 0.2, 1), mask-image 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              ...maskStyle
            }}
            aria-hidden="true"
          />
        </motion.div>
      </AnimatePresence>
      
      {/* Navigation dots */}
      {showDots && (
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-white w-6' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
      
      {/* Frosted glass effect with focus zone */}
      {showFocusZone && (
        <div 
          className="absolute inset-0 backdrop-blur-sm transition-all duration-300"
          style={{
            WebkitMaskImage: `radial-gradient(
              circle ${clearRadius}px at ${position.x}px ${position.y}px, 
              transparent 0%, 
              black 100%
            )`,
            maskImage: `radial-gradient(
              circle ${clearRadius}px at ${position.x}px ${position.y}px, 
              transparent 0%, 
              black 100%
            )`,
            WebkitBackdropFilter: `blur(${blurRadius}px)`,
            backdropFilter: `blur(${blurRadius}px)`,
          }}
          onMouseMove={handleMouseMove}
        />
      )}
    </div>
  );
}
