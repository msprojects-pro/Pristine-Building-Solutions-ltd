import React from 'react';
import { motion } from 'motion/react';
import {
  Home,
  Hammer,
  Construction,
  Layers,
  Sparkles,
  Bath,
  BrickWall,
  ArrowUpRight,
} from 'lucide-react';

interface ServicesProps {
  onOpenQuote: () => void;
}

export default function Services({ onOpenQuote }: ServicesProps) {
  const servicesList = [
    {
      icon: Home,
      title: 'House Extensions',
      desc: 'Maximise your living space and add substantial value to your property. We construct flawless single or double-storey brick extensions, wrap-around additions, and conservatory conversions.',
      details: 'Includes architectural layout integration, brick matching, structural steels, insulated roofing, and internal rendering.',
    },
    {
      icon: Construction,
      title: 'New Build Homes',
      desc: 'Build your dream custom home from the ground up. Our turnkey residential building service covers excavations, foundations, utility setup, brickwork, first and second-fix, and premium fittings.',
      details: 'NHBC/Building Control compliant. Master brickwork, energy-efficient timber frame or traditional block cavities, and complete structural guarantees.',
    },
    {
      icon: Layers,
      title: 'Structural Alterations',
      desc: 'Create bright, open-plan spaces safely. We specialise in chimney breast removals, load-bearing partition wall removals, and installing heavy RSJ steel beams with structural engineer signoffs.',
      details: 'All structural works are carried out with heavy-duty props, precise acrow supports, padstones, and prompt safety certifications.',
    },
    {
      icon: Hammer,
      title: 'Full Renovations & Refurbishments',
      desc: 'Breathe new life into aging or dated properties. We handle complete Victorian or modern house refurbishments, structural retrofitting, plastering, custom timber joinery, and premium rewires.',
      details: 'Perfect for property developers or new homeowners. Damp proofing, wall replastering, floor leveling, and modern updates.',
    },
    {
      icon: ArrowUpRight, // Map to represent Loft conversion vertical growth
      title: 'Loft Conversions',
      desc: 'Turn your dusty attic into a luxurious bedroom, master ensuite, or peaceful office space. We deliver stunning Dormer, Velux, and Hip-to-Gable loft conversions engineered to absolute perfection.',
      details: 'Includes structural floor reinforcements, staircase access construction, insulation, skylights, plumbing, and bespoke timber fits.',
    },
    {
      icon: Bath,
      title: 'Kitchen & Bathroom Remodels',
      desc: 'Elevate your daily living. We design and install high-end modern kitchens and luxury bathrooms, pairing flawless floor tiling with modern custom plumbing, electrical controls, and cabinetry.',
      details: 'We handle underfloor heating, walk-in wet room setups, bespoke breakfast islands, ambient spotlights, and marble finishes.',
    },
    {
      icon: BrickWall,
      title: 'Brickwork & Groundworks',
      desc: 'Quality begins from the soil up. From foundational excavation and trenching to professional garden retaining walls, master brickwork, garden patios, and block paving driveways.',
      details: 'Precise ground drainage layouts, structural concrete footings, brick matching, lime mortar options, and elegant boundary walls.',
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl text-left space-y-4 mb-16">
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-primary">
            Our Expertise
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-dark tracking-tight leading-tight">
            High-End Construction Services in South Yorkshire
          </h2>
          <p className="font-sans text-brand-secondary text-base leading-relaxed max-w-2xl">
            Whether you are expanding your family space or undertaking a major commercial development, our skilled local builders provide professional, reliable, and project-managed services.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-brand-primary/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-6">
                  {/* Icon Block */}
                  <div className="h-12 w-12 rounded-xl bg-brand-accent text-brand-primary group-hover:bg-brand-primary group-hover:text-brand-dark flex items-center justify-center transition-colors duration-300">
                    <IconComponent className="h-6 w-6" />
                  </div>

                  {/* Text Content */}
                  <div className="space-y-3">
                    <h3 className="font-display font-bold text-xl text-brand-dark group-hover:text-brand-primary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="font-sans text-sm text-brand-secondary leading-relaxed">
                      {service.desc}
                    </p>
                  </div>

                  {/* Bullet Spec block */}
                  <div className="pt-4 border-t border-gray-50 bg-gray-50/50 p-3.5 rounded-xl text-xs text-brand-secondary/90 leading-relaxed italic">
                    <span className="font-semibold text-brand-dark not-italic block mb-1">Pristine Standard:</span>
                    {service.details}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-6 mt-4">
                  <button
                    onClick={onOpenQuote}
                    className="text-xs font-display font-bold uppercase tracking-wider text-brand-secondary group-hover:text-brand-primary flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Enquire About This</span>
                    <span className="text-brand-primary group-hover:translate-x-1 transition-transform inline-block">→</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner Section */}
        <div className="mt-16 bg-brand-dark rounded-3xl p-8 md:p-12 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-3 max-w-xl text-left">
            <h3 className="font-display font-bold text-xl md:text-2xl">
              Have a bespoke structural project or custom idea?
            </h3>
            <p className="font-sans text-sm text-gray-400">
              We work closely with structural engineers, architects, and designers to bring unique layouts and custom requests to absolute perfection. Let's discuss details.
            </p>
          </div>
          <button
            onClick={onOpenQuote}
            className="bg-brand-primary hover:bg-brand-primary-hover text-brand-dark font-display font-bold py-3.5 px-8 rounded-xl transition-all cursor-pointer shadow-md hover:shadow-lg whitespace-nowrap"
          >
            Request Free Consultation
          </button>
        </div>

      </div>
    </section>
  );
}
