import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { motion, AnimatePresence } from 'motion/react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', path: '/features' },
    { name: 'Technology', path: '/technology' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-brand-black/90 backdrop-blur-md border-b border-brand-marron/30 py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img 
            src="https://miaoda-conversation-file.s3cdn.medo.dev/user-9swen2wwapkw/conv-9sweoe9tuwao/20260222/file-9t6empp4efwg.png" 
            alt="InflateSafe Logo" 
            className="w-10 h-10 object-contain"
          />
          <span className="text-2xl font-bold tracking-tighter text-white uppercase">
            INFLATE<span className="text-brand-orange">SAFE</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium tracking-widest uppercase transition-colors hover:text-brand-orange ${
                location.pathname === link.path ? 'text-brand-orange' : 'text-gray-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Button asChild variant="default" className="bg-brand-orange hover:bg-brand-orange/90 text-white font-bold rounded-none px-8">
            <Link to="/checkout">SHOP NOW</Link>
          </Button>
        </div>

        {/* Mobile Nav Trigger */}
        <div className="flex items-center gap-4 md:hidden">
           <Link to="/checkout" className="text-white relative">
            <ShoppingCart className="w-6 h-6" />
          </Link>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-brand-marron/20">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-brand-black border-brand-marron/30 text-white p-0">
              <div className="flex flex-col h-full pt-20 px-8 gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="text-2xl font-bold tracking-tighter hover:text-brand-orange transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <Button asChild className="bg-brand-orange hover:bg-brand-orange/90 text-white font-bold mt-4 py-6 text-xl">
                  <Link to="/checkout">SHOP NOW</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
