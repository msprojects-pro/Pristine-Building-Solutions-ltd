import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { TestimonialItem } from '../types';

export default function Testimonials() {
  const testimonials: TestimonialItem[] = [
    {
      id: 'test1',
      name: 'David & Sarah Harrison',
      location: 'Rotherham, South Yorkshire',
      quote: 'Pristine Building Solutions did a rear extension for us and we couldn\'t be happier. From the groundworks to the final roof tiling, their builders were incredibly neat, respectful, and transparent about costs. Highly recommend!',
      rating: 5,
      projectType: 'Rear House Extension',
    },
    {
      id: 'test2',
      name: 'Richard Wood',
      location: 'Sheffield',
      quote: 'Excellent service. They removed a structural load-bearing wall and installed the RSJ steels in just two days. Pristine handled all coordination with the building control officer and provided full safety sign-offs. Very neat work.',
      rating: 5,
      projectType: 'Structural Alteration',
    },
    {
      id: 'test3',
      name: 'Emma Linley',
      location: 'Doncaster',
      quote: 'The team completed a master loft conversion for us last year. Exceptional craftsmanship. The joinery on the new staircase is flawless, and they matched the skylights exactly to our architectural plans. Zero stress!',
      rating: 5,
      projectType: 'Loft Conversion Suite',
    },
    {
      id: 'test4',
      name: 'Michael Thompson',
      location: 'Barnsley',
      quote: 'Pristine managed our full property refurbishment. They replastered, rewired, fitted custom cabinetry, and laid a stunning marble bathroom. True to their name, they left the house absolutely immaculate upon handover.',
      rating: 5,
      projectType: 'Full House Renovation',
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-brand-light relative overflow-hidden">
      {/* Absolute background accent decor */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl text-left space-y-4 mb-16">
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-primary">
            Client Reviews
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-dark tracking-tight leading-tight">
            Loved & Trusted By South Yorkshire Locals
          </h2>
          <p className="font-sans text-brand-secondary text-sm max-w-xl">
            Don't just take our word for it. Read honest feedback from local homeowners who trusted us with their house extensions, structural works, and dream projects.
          </p>
        </div>

        {/* Carousel / Feedback View */}
        <div className="relative max-w-4xl mx-auto" id="testimonial-carousel">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl p-8 md:p-12 border border-gray-100 shadow-xl flex flex-col justify-between gap-8 relative text-left"
            >
              {/* Giant quote icon */}
              <Quote className="absolute right-8 top-8 h-16 w-16 text-brand-primary/10 pointer-events-none" />

              <div className="space-y-6">
                {/* Rating Stars */}
                <div className="flex gap-1">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-brand-primary text-brand-primary" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="font-sans text-base md:text-lg text-brand-dark leading-relaxed italic font-medium">
                  "{testimonials[currentIndex].quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100 flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 bg-brand-accent text-brand-primary rounded-full flex items-center justify-center border border-brand-primary/20">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-brand-dark leading-tight">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="font-sans text-xs text-brand-secondary">
                      {testimonials[currentIndex].location}
                    </p>
                  </div>
                </div>

                {/* Tag */}
                <span className="bg-brand-accent/50 text-brand-secondary text-[11px] font-mono uppercase tracking-wider px-3 py-1.5 rounded-lg border border-brand-primary/10">
                  Project: <span className="font-semibold text-brand-dark">{testimonials[currentIndex].projectType}</span>
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={handlePrev}
              className="p-3 bg-white border border-gray-100 hover:border-brand-primary rounded-full hover:shadow-md transition-all text-brand-secondary hover:text-brand-dark cursor-pointer"
              id="prev-testimonial-btn"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 bg-brand-primary hover:bg-brand-primary-hover rounded-full shadow-md hover:shadow-lg transition-all text-brand-dark cursor-pointer font-bold"
              id="next-testimonial-btn"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Business Credentials Badge Row */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-4xl mx-auto">
          <div className="p-4 bg-white rounded-2xl border border-gray-50 shadow-sm">
            <div className="font-display font-extrabold text-2xl md:text-3xl text-brand-primary">100%</div>
            <div className="font-sans text-xs text-brand-secondary font-semibold mt-1">Satisfaction Guarantee</div>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-gray-50 shadow-sm">
            <div className="font-display font-extrabold text-2xl md:text-3xl text-brand-primary">15+</div>
            <div className="font-sans text-xs text-brand-secondary font-semibold mt-1">Years Combined Exp</div>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-gray-50 shadow-sm">
            <div className="font-display font-extrabold text-2xl md:text-3xl text-brand-primary">Fully</div>
            <div className="font-sans text-xs text-brand-secondary font-semibold mt-1">Insured & Certified</div>
          </div>
          <div className="p-4 bg-white rounded-2xl border border-gray-50 shadow-sm">
            <div className="font-display font-extrabold text-2xl md:text-3xl text-brand-primary">Local</div>
            <div className="font-sans text-xs text-brand-secondary font-semibold mt-1">Rotherham Business</div>
          </div>
        </div>

      </div>
    </section>
  );
}
