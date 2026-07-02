import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import { Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const handleOpenQuote = () => setIsQuoteOpen(true);
  const handleCloseQuote = () => setIsQuoteOpen(false);

  return (
    <div className="relative min-h-screen bg-brand-light text-brand-dark flex flex-col font-sans selection:bg-brand-primary/30" id="app-root-container">
      
      {/* Sticky Header */}
      <Navbar onOpenQuote={handleOpenQuote} />

      {/* Main Sections */}
      <main className="flex-grow">
        <Hero onOpenQuote={handleOpenQuote} />
        
        <About />
        
        <Services onOpenQuote={handleOpenQuote} />
        
        <Gallery />
        
        <Testimonials />
        
        <Contact />
      </main>

      {/* Footer */}
      <Footer onOpenQuote={handleOpenQuote} />

      {/* Quote Request Modal */}
      <QuoteModal isOpen={isQuoteOpen} onClose={handleCloseQuote} />

      {/* Floating Action Button (FAB) for Mobile Call-Now & Free Quote */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-5 md:hidden">
        
        {/* Mobile quick Quote FAB */}
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', delay: 1 }}
          onClick={handleOpenQuote}
          className="p-4 bg-white border border-gray-100 text-brand-dark hover:text-brand-primary rounded-full shadow-2xl flex items-center justify-center transition-all cursor-pointer"
          aria-label="Request Quote"
        >
          <MessageSquare className="h-6 w-6 text-brand-primary" />
        </motion.button>

        {/* Mobile quick Call FAB (Vibrant Teal as requested) */}
        <motion.a
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', delay: 1.2 }}
          href="tel:+447969247967"
          className="p-4 bg-brand-primary text-brand-dark rounded-full shadow-2xl flex items-center justify-center transition-all cursor-pointer border border-brand-primary-hover animate-bounce"
          aria-label="Call Pristine Building Solutions"
        >
          <Phone className="h-6 w-6" />
        </motion.a>
      </div>

    </div>
  );
}
