import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenQuote: () => void;
}

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Our Work', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
      id="main-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand Name */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className={`h-11 w-11 rounded-full flex-shrink-0 flex items-center justify-center font-display font-black text-xl transition-all duration-300 shadow-md ${
              scrolled
                ? 'bg-brand-primary text-brand-dark border-2 border-brand-primary/30'
                : 'bg-white text-brand-dark border-2 border-brand-primary'
            }`}>
              P
            </div>
            <div className="flex flex-col">
              <span className={`font-display font-bold text-lg md:text-xl leading-tight tracking-tight transition-colors duration-300 ${
                scrolled ? 'text-brand-dark group-hover:text-brand-primary' : 'text-white group-hover:text-brand-primary'
              }`}>
                Pristine
              </span>
              <span className={`font-sans font-semibold text-[10px] uppercase tracking-wider transition-colors duration-300 ${
                scrolled ? 'text-brand-secondary' : 'text-gray-300'
              }`}>
                Building Solutions LTD
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`font-sans font-semibold text-sm transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-primary after:transition-all hover:after:w-full ${
                    scrolled ? 'text-brand-dark hover:text-brand-primary' : 'text-white hover:text-brand-primary'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <a
                href="tel:+447969247967"
                className={`flex items-center gap-2 font-sans font-semibold text-sm transition-colors ${
                  scrolled ? 'text-brand-secondary hover:text-brand-dark' : 'text-gray-300 hover:text-white'
                }`}
              >
                <Phone className="h-4 w-4 text-brand-primary" />
                <span>07969 247967</span>
              </a>
              <button
                onClick={onOpenQuote}
                className="bg-brand-primary hover:bg-brand-primary-hover text-brand-dark font-display font-semibold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center gap-1.5"
                id="navbar-cta-btn"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Get a Free Quote</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-3">
            <a
              href="tel:+447969247967"
              className="p-2.5 bg-brand-accent text-brand-primary rounded-full hover:bg-brand-primary/10 transition-colors"
              aria-label="Call Pristine Building Solutions"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 transition-colors ${
                scrolled ? 'text-brand-dark hover:text-brand-primary' : 'text-white hover:text-brand-primary'
              }`}
              id="mobile-menu-toggle"
              aria-label="Toggle mobile navigation menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
            id="mobile-drawer"
          >
            <div className="px-4 pt-4 pb-6 space-y-3 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-sans font-medium text-base text-brand-dark hover:text-brand-primary hover:bg-brand-accent px-3 py-2.5 rounded-lg transition-all"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
                <a
                  href="tel:+447969247967"
                  className="flex items-center justify-center gap-2 font-sans font-semibold text-base py-3 rounded-lg border border-gray-200 text-brand-secondary hover:bg-gray-50 transition-all"
                >
                  <Phone className="h-4 w-4 text-brand-primary" />
                  <span>Call 07969 247967</span>
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full bg-brand-primary hover:bg-brand-primary-hover text-brand-dark font-display font-semibold py-3.5 rounded-lg transition-all text-center flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                  id="mobile-navbar-cta-btn"
                >
                  <FileText className="h-4 w-4" />
                  <span>Request a Free Quote</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
