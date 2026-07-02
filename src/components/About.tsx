import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, HardHat, Home, FileCheck, Hammer, Sparkles } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: ShieldCheck,
      title: 'Fully Accredited & Insured',
      desc: 'All our structural modifications and construction works are backed by full public liability insurance and strict building control compliance.',
    },
    {
      icon: HardHat,
      title: 'Expert Local Craftsmanship',
      desc: 'Based in Rotherham, our builders bring decades of combined experience, delivering absolute structural integrity and outstanding finishes.',
    },
    {
      icon: Sparkles,
      title: 'Pristine Clean Standards',
      desc: 'True to our name, we pride ourselves on tidy workspaces, minimal disruption to your home life, and a flawless final handoff.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Section Header & Split Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Column 1: Image / Big Circular Logo Presentation */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="relative p-4 bg-brand-accent/50 rounded-full border border-brand-primary/20 max-w-sm w-full aspect-square flex items-center justify-center shadow-lg"
              id="about-logo-frame"
            >
              {/* Outer decorative rings */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-brand-primary/20 animate-spin-slow pointer-events-none" />
              <div className="absolute inset-8 rounded-full border border-brand-secondary/10 pointer-events-none" />
              
              {/* Actual Circular Logo */}
              <div className="relative h-72 w-72 sm:h-80 sm:w-80 rounded-full overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-tr from-brand-dark to-brand-secondary flex flex-col items-center justify-center text-white">
                <span className="font-display font-black text-8xl sm:text-9xl text-brand-primary tracking-tighter drop-shadow-md select-none">
                  P
                </span>
                <span className="font-sans font-extrabold text-[10px] tracking-widest uppercase text-gray-300 mt-1">
                  PRISTINE BUILDING
                </span>
              </div>

              {/* Float Badge */}
              <div className="absolute -bottom-4 bg-brand-dark text-white py-3 px-6 rounded-2xl border border-gray-800 shadow-xl flex items-center gap-2">
                <Home className="h-5 w-5 text-brand-primary" />
                <span className="font-display font-bold text-sm tracking-wide">Est. Rotherham</span>
              </div>
            </motion.div>
          </div>

          {/* Column 2: Narrative Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-primary">
                About The Company
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-dark tracking-tight leading-tight">
                South Yorkshire’s Premier Building Specialists
              </h2>
            </div>

            <p className="font-sans text-brand-secondary text-base leading-relaxed">
              At **Pristine Building Solutions LTD**, we believe that every construction project represents an investment in your future. Based in **Rotherham**, we serve residential and commercial clients across **South Yorkshire**, including Sheffield, Doncaster, Barnsley, and nearby areas.
            </p>

            <p className="font-sans text-brand-secondary text-base leading-relaxed">
              Specialising in high-end **House Extensions**, custom **New Builds**, seamless **Structural Alterations**, and complete home **Renovations**, we have built a stellar reputation based on precision engineering, premium materials, and transparent communication. We handle everything from building control approvals and initial groundworks to brickwork, roofing, and structural steels.
            </p>

            {/* Icons row */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-accent rounded-lg text-brand-primary">
                  <FileCheck className="h-5 w-5" />
                </div>
                <span className="font-sans font-semibold text-sm text-brand-dark">Building Control Handled</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-accent rounded-lg text-brand-primary">
                  <Hammer className="h-5 w-5" />
                </div>
                <span className="font-sans font-semibold text-sm text-brand-dark">Complete Project Managed</span>
              </div>
            </div>
          </div>

        </div>

        {/* Our Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-brand-light hover:bg-white p-8 rounded-2xl border border-gray-100 hover:border-brand-primary/20 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="h-12 w-12 rounded-xl bg-brand-accent group-hover:bg-brand-primary text-brand-primary group-hover:text-brand-dark flex items-center justify-center mb-6 transition-colors duration-300">
                <v.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-brand-dark mb-2">
                {v.title}
              </h3>
              <p className="font-sans text-sm text-brand-secondary leading-relaxed">
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
