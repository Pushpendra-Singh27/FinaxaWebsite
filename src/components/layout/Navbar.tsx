import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const closeAllMenus = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={cn(
      'fixed w-full z-50 transition-all duration-300',
      isScrolled ? 'bg-background/95 backdrop-blur-sm shadow-sm py-2' : 'bg-background/80 py-4',
    )}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 z-50">
            <img 
              src="/Celestia Capital Logo-LightMode.svg" 
              alt="Celestia Capital" 
              className="h-10 w-auto transition-transform duration-300 hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-md transition-colors',
                  isActive(link.path) 
                    ? 'text-primary bg-primary/10' 
                    : 'text-foreground/90 hover:text-primary hover:bg-muted/50',
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center">
              <Button className="bg-primary hover:bg-primary/90">
                Request a Callback
              </Button>
            </div>

            <button 
              className="md:hidden p-2 rounded-md text-foreground hover:bg-muted transition-colors z-50"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </nav>
        </div>

        {/* Mobile menu */}
        <div 
          className={cn(
            'md:hidden fixed inset-0 bg-background/95 backdrop-blur-sm transition-all duration-300 ease-in-out pt-20',
            mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none',
          )}
          onClick={() => setMobileMenuOpen(false)}
        >
          <div 
            className="container mx-auto px-4 py-2 overflow-y-auto max-h-[calc(100vh-5rem)]"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    'flex items-center justify-between w-full px-4 py-3 text-base font-medium rounded-md transition-colors',
                    isActive(link.path)
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground/90 hover:bg-muted/50',
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            
            <div className="mt-6 pt-6 border-t border-muted/20">
              <Button className="w-full">
                Request a Callback
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
