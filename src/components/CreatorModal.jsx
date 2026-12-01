import React from 'react';
import { X, Instagram, Youtube, MapPin, TrendingUp, Users, ArrowUpRight } from 'lucide-react';

export default function CreatorModal({ creator, onClose, onBook }) {
  if (!creator) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md border border-neutral-200 flex items-center justify-center text-neutral-800 hover:bg-black hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image */}
        <div className="md:col-span-5 aspect-[4/5] md:aspect-auto bg-neutral-100">
          <img
            src={creator.image}
            alt={creator.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-800">
                {creator.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {creator.location}
              </span>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl text-black tracking-tight">
              {creator.name}
            </h2>
            <p className="text-sm text-neutral-500 font-medium mt-0.5">{creator.handle}</p>

            <p className="text-sm text-neutral-600 leading-relaxed mt-4">
              {creator.bio}
            </p>

            {/* Key Metrics */}
            <div className="grid grid-cols-3 gap-3 my-6 py-4 border-y border-neutral-100">
              <div>
                <div className="flex items-center gap-1 text-neutral-400 text-[11px] uppercase tracking-wider">
                  <Users className="w-3 h-3" /> Total Reach
                </div>
                <p className="font-display font-bold text-lg text-black mt-1">
                  {creator.followers}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1 text-neutral-400 text-[11px] uppercase tracking-wider">
                  <TrendingUp className="w-3 h-3" /> Engagement
                </div>
                <p className="font-display font-bold text-lg text-black mt-1">
                  {creator.engagement}
                </p>
              </div>
              <div>
                <div className="text-neutral-400 text-[11px] uppercase tracking-wider">
                  Platforms
                </div>
                <div className="flex items-center gap-2 mt-1.5 text-neutral-800">
                  <Instagram className="w-4 h-4" />
                  {creator.platforms.youtube && <Youtube className="w-4 h-4" />}
                </div>
              </div>
            </div>

            {/* Past Brand Collaborations */}
            <div>
              <p className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold mb-2">
                Selected Brand Collaborations
              </p>
              <div className="flex flex-wrap gap-1.5">
                {creator.brands.map((brand) => (
                  <span
                    key={brand}
                    className="text-xs px-3 py-1 rounded-full border border-neutral-200 text-neutral-700 font-medium"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action CTA */}
          <div className="mt-8 pt-4 flex items-center gap-3">
            <button
              onClick={() => {
                onClose();
                onBook(creator);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-black text-white text-xs uppercase tracking-wider font-semibold py-3.5 px-6 rounded-full hover:bg-neutral-800 transition-all"
            >
              Enquire for Campaign
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
