import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, MapPin, Search, Maximize2, X, Hammer } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  imageUrl: string;
  description: string;
  details: string[];
}

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 'proj1',
      title: 'Modern Single-Storey Rear Extension',
      category: 'Extensions',
      location: 'Rotherham, South Yorkshire',
      imageUrl: '/images/hero_extension_1783006176773.jpg',
      description: 'A beautiful luxury brick extension designed to connect the kitchen directly with the landscaped garden space via premium high-spec bi-fold doors.',
      details: [
        'Premium brickwork matched perfectly to the original 1930s house facade',
        '3-metre black aluminium thermal break bi-folding doors',
        'Vaulted ceilings with three insulated remote-controlled skylights',
        'Complete wet underfloor heating system integrated with heat pump'
      ]
    },
    {
      id: 'proj2',
      title: 'NHBC Double-Fronted Detached House',
      category: 'New Builds',
      location: 'Wath-upon-Dearne, Rotherham',
      imageUrl: '/images/gallery_new_build_1783006196854.jpg',
      description: 'A custom turn-key residential new build home constructed with traditional cavity brickwork, high-end timber frames, and bespoke stone heads and sills.',
      details: [
        'Full foundations, excavation, and damp-proof membrane layout',
        'Acoustic soundproofed interior partition walls',
        'Underfloor heating across the entire ground floor layout',
        'Large block paved 3-car driveway with integrated drainage'
      ]
    },
    {
      id: 'proj3',
      title: 'Luxury Kitchen & Open-Plan Renovation',
      category: 'Renovations',
      location: 'Bawtry, Doncaster',
      imageUrl: '/images/gallery_renovation_1783006214728.jpg',
      description: 'A complete internal structural renovation of a dated country cottage, removing load-bearing walls to establish a beautiful open-plan kitchen and dining lounge.',
      details: [
        'Installation of three structural RSJ steels (load-bearing walls removed)',
        'Bespoke hand-painted kitchen cabinets with solid oak drawer boxes',
        'Bookmatched Calacatta marble waterfall kitchen island',
        'Integrated ambient dimmable LED smart lighting'
      ]
    },
    {
      id: 'proj4',
      title: 'Premium Dormer Loft Conversion',
      category: 'Loft Conversions',
      location: 'Sheffield, South Yorkshire',
      imageUrl: '/images/gallery_loft_1783006230929.jpg',
      description: 'An elegant vertical expansion of a detached home, transforming a dark attic space into a stunning double bedroom suite with a separate walk-in wardrobe.',
      details: [
        'Acoustic and thermal insulation exceeding building regulation standards',
        'Two large high-performance pine-frame Velux roof windows',
        'Custom-crafted staircase mimicking the existing home joinery',
        'Ensuite layout with wet room shower, floating basin, and vanity'
      ]
    },
  ];

  const categories = ['All', 'Extensions', 'New Builds', 'Renovations', 'Loft Conversions'];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4 text-left">
            <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-primary">
              Completed Projects
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-dark tracking-tight leading-tight">
              A Gallery of Our Pristine Work
            </h2>
            <p className="font-sans text-brand-secondary text-sm max-w-xl leading-relaxed">
              Explore some of our recent building projects in Rotherham, Sheffield, and surrounding regions. We take absolute pride in our premium craftsmanship and tidy finishes.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 pt-2 border-b border-gray-100 w-full md:w-auto" id="gallery-filter-tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-display font-bold rounded-lg transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-brand-primary text-brand-dark shadow-sm'
                    : 'text-brand-secondary hover:text-brand-dark hover:bg-brand-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          id="gallery-masonry-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-brand-light rounded-2xl overflow-hidden border border-gray-100 hover:border-brand-primary/20 hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
              >
                {/* Image Frame */}
                <div className="relative aspect-video overflow-hidden bg-gray-100 flex-shrink-0">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="p-3 bg-white hover:bg-brand-primary text-brand-dark rounded-full shadow-lg transition-all transform translate-y-4 group-hover:translate-y-0 cursor-pointer"
                      title="View Details"
                    >
                      <Maximize2 className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-brand-dark font-display font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border border-gray-200">
                    {project.category}
                  </span>
                </div>

                {/* Info Area */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 text-xs text-brand-secondary">
                      <MapPin className="h-3.5 w-3.5 text-brand-primary" />
                      <span>{project.location}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg md:text-xl text-brand-dark group-hover:text-brand-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-sans text-xs text-brand-secondary leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 mt-4 flex items-center justify-between">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="text-xs font-display font-bold uppercase tracking-wider text-brand-secondary hover:text-brand-primary flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Explore Project Specs</span>
                      <span>→</span>
                    </button>
                    <div className="flex items-center gap-1 text-[11px] font-mono text-brand-secondary">
                      <Camera className="h-3 w-3 text-brand-primary" />
                      <span>4 Photos</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox / Details Drawer Modal */}
        <AnimatePresence>
          {activeProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveProject(null)}
                className="fixed inset-0 bg-black/80 backdrop-blur-md"
              />

              {/* Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative z-10 w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 max-h-[90vh] flex flex-col"
                id="gallery-detail-lightbox"
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveProject(null)}
                  className="absolute top-4 right-4 z-20 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-md transition-colors"
                  aria-label="Close Lightbox"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Content Splitted */}
                <div className="overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-2">
                  
                  {/* Left: Image */}
                  <div className="relative aspect-video md:aspect-auto bg-brand-dark min-h-[300px]">
                    <img
                      src={activeProject.imageUrl}
                      alt={activeProject.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-6 left-6 text-white text-left space-y-1">
                      <span className="bg-brand-primary text-brand-dark text-[10px] uppercase tracking-widest font-display font-extrabold px-3 py-1 rounded-full">
                        {activeProject.category}
                      </span>
                      <h4 className="font-display font-bold text-lg sm:text-xl drop-shadow-sm mt-2">
                        {activeProject.title}
                      </h4>
                    </div>
                  </div>

                  {/* Right: Info Specs */}
                  <div className="p-6 md:p-8 space-y-6 text-left">
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs text-brand-secondary font-medium">
                        <MapPin className="h-4 w-4 text-brand-primary" />
                        <span>{activeProject.location}</span>
                      </div>
                      <h3 className="font-display font-extrabold text-2xl text-brand-dark">
                        Project Overview
                      </h3>
                      <p className="font-sans text-sm text-brand-secondary leading-relaxed">
                        {activeProject.description}
                      </p>
                    </div>

                    {/* Specifications List */}
                    <div className="space-y-4">
                      <h4 className="font-display font-bold text-sm text-brand-dark uppercase tracking-wider flex items-center gap-2 border-b border-gray-100 pb-2">
                        <Hammer className="h-4 w-4 text-brand-primary" />
                        <span>Technical Specifications</span>
                      </h4>
                      <ul className="space-y-3">
                        {activeProject.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-brand-secondary">
                            <span className="h-5 w-5 rounded-full bg-brand-accent text-brand-primary flex-shrink-0 flex items-center justify-center font-display font-bold text-xs mt-0.5">
                              {idx + 1}
                            </span>
                            <span className="leading-relaxed">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom CTA */}
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div className="text-xs text-brand-secondary">
                        Want a similar build for your property?
                      </div>
                      <button
                        onClick={() => {
                          setActiveProject(null);
                          // Trigger contact form or quote
                          const contactSec = document.getElementById('contact');
                          if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="bg-brand-primary hover:bg-brand-primary-hover text-brand-dark font-display font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-lg shadow-sm transition-all cursor-pointer"
                      >
                        Enquire Now
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
