import React from 'react';
import { ShieldCheck, ArrowUp, Phone, Mail, MapPin } from 'lucide-react';

interface FooterProps {
  onOpenQuote: () => void;
}

export default function Footer({ onOpenQuote }: FooterProps) {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left mb-12">
          
          {/* Col 1: Brand Info & Logo */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-full bg-brand-primary text-brand-dark flex items-center justify-center font-display font-black text-xl border-2 border-brand-primary/40 shadow-sm flex-shrink-0 select-none">
                P
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-lg leading-tight tracking-tight text-white">
                  Pristine
                </span>
                <span className="font-sans font-medium text-[10px] uppercase tracking-wider text-brand-primary">
                  Building Solutions LTD
                </span>
              </div>
            </div>

            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              Pristine Building Solutions LTD is South Yorkshire’s leading building company specializing in high-quality extensions, new builds, structural alterations, and renovations in Rotherham and surrounding areas.
            </p>

            <div className="flex items-center gap-2 text-xs text-gray-400">
              <ShieldCheck className="h-4 w-4 text-brand-primary" />
              <span>Registered in England & Wales</span>
            </div>
          </div>

          {/* Col 2: Services Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white border-b border-gray-800 pb-2">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-medium">
              <li>
                <a href="#services" className="hover:text-brand-primary transition-colors">
                  House Extensions
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-brand-primary transition-colors">
                  New Build Homes
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-brand-primary transition-colors">
                  Structural Alterations
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-brand-primary transition-colors">
                  Full Home Renovations
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-brand-primary transition-colors">
                  Loft Conversions
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-brand-primary transition-colors">
                  Kitchen & Bathrooms
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white border-b border-gray-800 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-medium">
              <li>
                <a href="#home" className="hover:text-brand-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-brand-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-brand-primary transition-colors">
                  Completed Projects
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-brand-primary transition-colors">
                  Client Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-brand-primary transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenQuote}
                  className="text-brand-primary hover:underline transition-all cursor-pointer font-bold uppercase tracking-wider text-[10px]"
                >
                  Request Free Quote
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Details */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white border-b border-gray-800 pb-2">
              Get in Touch
            </h4>
            <div className="space-y-3 text-xs text-gray-400">
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-brand-primary flex-shrink-0" />
                <a href="tel:+447969247967" className="hover:text-brand-primary transition-colors font-semibold text-white">
                  +44 7969 247967
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-brand-primary flex-shrink-0" />
                <a href="mailto:info@pristine-building.co.uk" className="hover:text-brand-primary transition-colors break-all">
                  info@pristine-building.co.uk
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-brand-primary flex-shrink-0" />
                <span>
                  Rotherham, South Yorkshire, <br />
                  United Kingdom
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: License, Copyright and Scroll to Top */}
        <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <p className="text-[11px] text-gray-500 font-mono">
              &copy; {new Date().getFullYear()} Pristine Building Solutions LTD. All rights reserved.
            </p>
            <p className="text-[9px] text-gray-600 font-sans">
              Company Registration Number: Registered in the UK. Designed to absolute premium construction standards.
            </p>
          </div>

          {/* Scroll to top button */}
          <button
            onClick={handleScrollTop}
            className="p-2.5 bg-gray-800 hover:bg-brand-primary text-gray-400 hover:text-brand-dark rounded-xl transition-all shadow-md group cursor-pointer"
            id="scroll-to-top-btn"
            aria-label="Scroll to top of website"
          >
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
