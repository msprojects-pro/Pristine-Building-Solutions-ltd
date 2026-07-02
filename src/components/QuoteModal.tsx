import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle, Phone, Mail, FileText } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QuoteModal({ isOpen, onClose }: QuoteModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Extension',
    location: 'Rotherham',
    budget: '£10k - £50k',
    details: '',
    contactMethod: 'Phone',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    setTimeout(() => {
      console.log('Quote Request Submitted:', formData);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectType: 'Extension',
      location: 'Rotherham',
      budget: '£10k - £50k',
      details: '',
      contactMethod: 'Phone',
    });
    setIsSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh]"
            id="quote-modal-container"
          >
            {/* Header */}
            <div className="px-6 py-4 bg-brand-dark text-white flex items-center justify-between border-b border-gray-800">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-brand-primary" />
                <h3 className="font-display font-semibold text-lg md:text-xl">Request a Free Quote</h3>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors p-1 rounded-full hover:bg-gray-800"
                id="close-modal-btn"
                aria-label="Close quote modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5" id="quote-request-form">
                  <p className="text-sm text-brand-secondary">
                    Tell us about your upcoming project. Our team of skilled builders in Rotherham will review your details and get back to you within 24 hours.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-brand-dark/80 uppercase tracking-wider mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-sm"
                        placeholder="John Smith"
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
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-sm"
                        placeholder="e.g. +44 7969 247967"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-brand-dark/80 uppercase tracking-wider mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-sm"
                        placeholder="john@example.co.uk"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-brand-dark/80 uppercase tracking-wider mb-1">
                        Project Location in Yorkshire *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-sm"
                        placeholder="e.g. Rotherham, Sheffield, Doncaster"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-brand-dark/80 uppercase tracking-wider mb-1">
                        Project Type
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-sm"
                      >
                        <option value="Extension">House Extension</option>
                        <option value="New Build">New Build Home</option>
                        <option value="Structural Alterations">Structural Alterations</option>
                        <option value="Renovations">Full Renovation / Refurbishment</option>
                        <option value="Loft Conversion">Loft Conversion</option>
                        <option value="Kitchen/Bathroom">Kitchen or Bathroom Remodel</option>
                        <option value="Groundworks">Brickwork & Groundworks</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-brand-dark/80 uppercase tracking-wider mb-1">
                        Estimated Budget
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-sm"
                      >
                        <option value="Under £10k">Under £10,000</option>
                        <option value="£10k - £50k">£10,000 - £50,000</option>
                        <option value="£50k - £100k">£50,000 - £100,000</option>
                        <option value="£100k - £250k">£100,000 - £250,000</option>
                        <option value="£250k+">£250,000 +</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-dark/80 uppercase tracking-wider mb-1">
                      Preferred Contact Method
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
                        <input
                          type="radio"
                          name="contactMethod"
                          value="Phone"
                          checked={formData.contactMethod === 'Phone'}
                          onChange={() => setFormData({ ...formData, contactMethod: 'Phone' })}
                          className="text-brand-primary focus:ring-brand-primary accent-brand-primary"
                        />
                        <span>Phone Call</span>
                      </label>
                      <label className="flex items-center gap-2 text-sm cursor-pointer select-none">
                        <input
                          type="radio"
                          name="contactMethod"
                          value="Email"
                          checked={formData.contactMethod === 'Email'}
                          onChange={() => setFormData({ ...formData, contactMethod: 'Email' })}
                          className="text-brand-primary focus:ring-brand-primary accent-brand-primary"
                        />
                        <span>Email</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-dark/80 uppercase tracking-wider mb-1">
                      Project Details & Description
                    </label>
                    <textarea
                      rows={4}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:border-brand-primary focus:bg-white transition-all text-sm resize-none"
                      placeholder="Please briefly describe what you would like done (e.g., modern single storey rear extension with skylights, approximate dimensions, etc.)."
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brand-primary hover:bg-brand-primary-hover text-brand-dark font-display font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                      id="submit-quote-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-2 border-brand-dark border-t-transparent" />
                          <span>Processing Request...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5" />
                          <span>Request Free Quote</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-6 flex flex-col items-center justify-center"
                  id="quote-success-panel"
                >
                  <div className="bg-brand-accent p-4 rounded-full text-brand-primary border border-brand-primary/20">
                    <CheckCircle className="h-16 w-16" />
                  </div>
                  <div className="space-y-2 max-w-md">
                    <h4 className="font-display font-bold text-2xl text-brand-dark">Quote Request Received!</h4>
                    <p className="text-brand-secondary text-sm">
                      Thank you, <span className="font-semibold text-brand-dark">{formData.name}</span>. Your request for a free consultation regarding a <span className="font-semibold text-brand-dark">{formData.projectType}</span> in <span className="font-semibold text-brand-dark">{formData.location}</span> has been logged.
                    </p>
                    <p className="text-brand-secondary text-sm">
                      We will contact you shortly by <span className="font-semibold text-brand-dark">{formData.contactMethod}</span> at your convenience.
                    </p>
                  </div>
                  <div className="pt-4 w-full max-w-xs space-y-3">
                    <a
                      href="tel:+447969247967"
                      className="w-full py-2.5 px-4 bg-brand-accent hover:bg-brand-primary/10 text-brand-dark font-semibold text-sm rounded-lg transition-all flex items-center justify-center gap-2 border border-brand-primary/30"
                    >
                      <Phone className="h-4 w-4 text-brand-primary" />
                      <span>Or Call Now: 07969 247967</span>
                    </a>
                    <button
                      onClick={resetForm}
                      className="w-full py-2.5 px-4 bg-brand-dark hover:bg-black text-white font-semibold text-sm rounded-lg transition-all"
                      id="quote-done-btn"
                    >
                      Close Window
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
