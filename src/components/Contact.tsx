import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, CheckCircle, Clock, Sparkles } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'House Extension Inquiry',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      console.log('Contact Message Submitted:', formData);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'House Extension Inquiry',
      message: '',
    });
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl text-left space-y-4 mb-16">
          <span className="font-sans font-bold text-xs uppercase tracking-widest text-brand-primary">
            Contact Us
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-dark tracking-tight leading-tight">
            Start Your Next Building Project Today
          </h2>
          <p className="font-sans text-brand-secondary text-sm max-w-xl">
            Get in touch to request an initial phone consultation or site visit. Based in Rotherham, we serve all surrounding towns and boroughs with exceptional building standards.
          </p>
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Contact details & Map card (5 cols) */}
          <div className="lg:col-span-5 space-y-8 text-left">
            
            {/* Quick Details List */}
            <div className="space-y-6">
              
              {/* Phone item */}
              <div className="flex items-start gap-4 p-5 bg-brand-light rounded-2xl border border-gray-100">
                <div className="p-3 bg-brand-accent text-brand-primary rounded-xl flex-shrink-0">
                  <Phone className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-brand-dark uppercase tracking-wider">
                    Call Our Team
                  </h4>
                  <a
                    href="tel:+447969247967"
                    className="font-sans font-semibold text-lg text-brand-dark hover:text-brand-primary transition-colors block"
                  >
                    +44 7969 247967
                  </a>
                  <p className="font-sans text-xs text-brand-secondary">
                    Available Monday to Saturday for consultations.
                  </p>
                </div>
              </div>

              {/* Email item */}
              <div className="flex items-start gap-4 p-5 bg-brand-light rounded-2xl border border-gray-100">
                <div className="p-3 bg-brand-accent text-brand-primary rounded-xl flex-shrink-0">
                  <Mail className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-brand-dark uppercase tracking-wider">
                    Email Inquiries
                  </h4>
                  <a
                    href="mailto:info@pristine-building.co.uk"
                    className="font-sans font-semibold text-base text-brand-dark hover:text-brand-primary transition-colors block break-all"
                  >
                    info@pristine-building.co.uk
                  </a>
                  <p className="font-sans text-xs text-brand-secondary">
                    We respond to emails within 24 hours.
                  </p>
                </div>
              </div>

              {/* Location item */}
              <div className="flex items-start gap-4 p-5 bg-brand-light rounded-2xl border border-gray-100">
                <div className="p-3 bg-brand-accent text-brand-primary rounded-xl flex-shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-brand-dark uppercase tracking-wider">
                    Our Location
                  </h4>
                  <p className="font-sans font-semibold text-base text-brand-dark">
                    Rotherham, United Kingdom
                  </p>
                  <p className="font-sans text-xs text-brand-secondary">
                    Serving South Yorkshire: Sheffield, Doncaster, Barnsley, Wath, & surrounding suburbs.
                  </p>
                </div>
              </div>

              {/* Hours item */}
              <div className="flex items-start gap-4 p-5 bg-brand-light rounded-2xl border border-gray-100">
                <div className="p-3 bg-brand-accent text-brand-primary rounded-xl flex-shrink-0">
                  <Clock className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm text-brand-dark uppercase tracking-wider">
                    Operating Hours
                  </h4>
                  <p className="font-sans font-medium text-sm text-brand-dark">
                    Mon - Fri: 8:00 AM - 6:00 PM <br />
                    Saturday: 9:00 AM - 4:00 PM
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Column 2: Interactive Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-brand-light p-8 rounded-3xl border border-gray-100">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-6 text-left" id="contact-form-block">
                <div className="space-y-2 mb-4">
                  <h3 className="font-display font-bold text-xl text-brand-dark">Send Us a Direct Message</h3>
                  <p className="font-sans text-xs text-brand-secondary">
                    Fill out our contact form below, and our construction estimators will review your inquiry immediately.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-brand-dark/80 uppercase tracking-wider mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-sm"
                      placeholder="e.g. Sarah Harrison"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-dark/80 uppercase tracking-wider mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-sm"
                      placeholder="e.g. +44 7969 247967"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-dark/80 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-sm"
                    placeholder="e.g. sarah@example.co.uk"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-dark/80 uppercase tracking-wider mb-1">
                    Inquiry Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-sm"
                  >
                    <option value="House Extension Inquiry">House Extension Inquiry</option>
                    <option value="New Build Home Consultation">New Build Home Consultation</option>
                    <option value="Structural Steels & RSJ Work">Structural Steels & RSJ Work</option>
                    <option value="Complete Home Renovation">Complete Home Renovation</option>
                    <option value="Loft Conversion Proposal">Loft Conversion Proposal</option>
                    <option value="Other Bespoke Build">Other Bespoke Build</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brand-dark/80 uppercase tracking-wider mb-1">
                    Your Message / Project Details *
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-sm resize-none"
                    placeholder="Please details what you are planning (e.g. single story extension with skylight, dimensions, or structural walls to remove), we will provide guidance."
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-brand-primary hover:bg-brand-primary-hover text-brand-dark font-display font-bold py-3.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed text-base"
                    id="contact-form-submit-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-brand-dark border-t-transparent" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center space-y-6 flex flex-col items-center justify-center"
                id="contact-success-panel"
              >
                <div className="bg-brand-accent p-4 rounded-full text-brand-primary border border-brand-primary/20">
                  <CheckCircle className="h-14 w-14" />
                </div>
                <div className="space-y-2 max-w-md">
                  <h3 className="font-display font-bold text-2xl text-brand-dark">Message Sent Successfully!</h3>
                  <p className="text-brand-secondary text-sm">
                    Thank you for reaching out, <span className="font-semibold text-brand-dark">{formData.name}</span>. Your inquiry regarding <span className="font-semibold text-brand-dark">{formData.subject}</span> has been securely received and logged.
                  </p>
                  <p className="text-brand-secondary text-sm">
                    Our team based in Rotherham will review your plans and contact you by email (<span className="font-semibold text-brand-dark">{formData.email}</span>) or phone shortly.
                  </p>
                </div>
                <button
                  onClick={resetForm}
                  className="px-6 py-2.5 bg-brand-dark hover:bg-black text-white font-semibold text-sm rounded-xl transition-all"
                >
                  Send Another Message
                </button>
              </motion.div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
