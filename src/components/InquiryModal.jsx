import React, { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

export default function InquiryModal({ isOpen, selectedCreator, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    email: '',
    creator: '',
    brief: ''
  });

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      creator: selectedCreator ? `${selectedCreator.name} (${selectedCreator.handle})` : 'Multiple / Roster Recommendation'
    }));
    setSubmitted(false);
  }, [selectedCreator, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-700 hover:bg-black hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-10 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-black mx-auto stroke-[1.5]" />
            <h3 className="font-display font-bold text-2xl text-black">
              Brief Received
            </h3>
            <p className="text-sm text-neutral-500 max-w-sm mx-auto">
              Our talent management desk at Influserv Collective will share media kits and deliverables within 24 hours.
            </p>
            <button
              onClick={onClose}
              className="mt-4 bg-black text-white text-xs uppercase tracking-wider font-semibold px-6 py-2.5 rounded-full"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-400 font-semibold">
              Brand Partnership
            </span>
            <h3 className="font-display font-bold text-2xl text-black mt-1">
              Start a Campaign
            </h3>
            <p className="text-xs text-neutral-500 mt-1 mb-6">
              Request media kits, rate cards, or curated talent recommendations.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">Your Name</label>
                  <input
                    required
                    type="text"
                    placeholder="Sneha S"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-200 focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1">Brand / Agency</label>
                  <input
                    required
                    type="text"
                    placeholder="Brand Name"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-200 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Work Email</label>
                <input
                  required
                  type="email"
                  placeholder="you@brand.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-200 focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Creator / Roster Interest</label>
                <input
                  type="text"
                  value={formData.creator}
                  onChange={(e) => setFormData({ ...formData, creator: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-neutral-50 border border-neutral-200 text-neutral-800 focus:outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Campaign Brief & Timeline</label>
                <textarea
                  rows="3"
                  required
                  placeholder="Tell us about your deliverables, target audience, and launch window..."
                  value={formData.brief}
                  onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-neutral-200 focus:outline-none focus:border-black resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white text-xs uppercase tracking-wider font-semibold py-3.5 rounded-full hover:bg-neutral-800 transition-colors"
              >
                Request Media Kit
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
