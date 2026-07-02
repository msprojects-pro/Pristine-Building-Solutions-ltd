import React from 'react';
import { motion } from 'motion/react';
import { Phone, ArrowRight, ShieldCheck, MapPin, Award } from 'lucide-react';

interface HeroProps {
  onOpenQuote: () => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {
  const heroBg = "/images/hero_extension_1783006176773.jpg";

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Teal/Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Premium construction project by Pristine Building Solutions LTD"
          className="w-full h-full object-cover object-center scale-105 animate-subtle-zoom"
          referrerPolicy="no-referrer"
        />
        {/* Dynamic Dark Gradient with Teal overlay tint */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/50" />
        <div className="absolute inset-0 bg-brand-primary/10 mix-blend-overlay" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full">
        <div className="max-w-3xl text-left space-y-8">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary/15 border border-brand-primary/30 backdrop-blur-md"
          >
            <ShieldCheck className="h-4 w-4 text-brand-primary" />
            <span className="font-sans font-semibold text-xs tracking-wider uppercase text-brand-primary">
              Licensed & Fully Insured Contractors
            </span>
          </motion.div>

          {/* Headline & Subheadline */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-none"
            >
              Crafting Your Vision Into <br className="hidden sm:inline" />
              <span className="text-brand-primary drop-shadow-sm">Pristine</span> Reality.
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-sans font-normal text-lg sm:text-xl text-gray-300 max-w-2xl leading-relaxed"
            >
              South Yorkshire’s Leading Building Company. Specialising in luxury <strong className="font-semibold text-white">House Extensions</strong>, custom <strong className="font-semibold text-white">New Build Homes</strong>, seamless <strong className="font-semibold text-white">Structural Alterations</strong>, and premium <strong className="font-semibold text-white">Renovations</strong>.
            </motion.p>
          </div>

          {/* Localized stats/badges */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 max-w-xl text-white/90 text-sm font-medium"
          >
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-sm p-3 rounded-xl">
              <MapPin className="h-5 w-5 text-brand-primary flex-shrink-0" />
              <span>Rotherham & South Yorkshire</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-sm p-3 rounded-xl">
              <Award className="h-5 w-5 text-brand-primary flex-shrink-0" />
              <span>High Craftsmanship</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-sm p-3 rounded-xl">
              <ShieldCheck className="h-5 w-5 text-brand-primary flex-shrink-0" />
              <span>Satisfaction Guaranteed</span>
            </div>
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
            id="hero-cta-buttons"
          >
            <button
              onClick={onOpenQuote}
              className="bg-brand-primary hover:bg-brand-primary-hover text-brand-dark font-display font-bold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer group text-base"
              id="hero-primary-cta"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="tel:+447969247967"
              className="bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-white/40 font-display font-semibold py-4 px-8 rounded-xl transition-all flex items-center justify-center gap-2 text-base backdrop-blur-sm"
              id="hero-secondary-cta"
            >
              <Phone className="h-5 w-5 text-brand-primary" />
              <span>Call 07969 247967</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Decorative slant overlay at bottom of hero */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-brand-light to-transparent pointer-events-none" />
    </section>
  );
}
