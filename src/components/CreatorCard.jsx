import React from 'react';
import { ArrowUpRight, Instagram, Youtube } from 'lucide-react';

export default function CreatorCard({ creator, onSelect }) {
  return (
    <div
      onClick={() => onSelect(creator)}
      className="group cursor-pointer flex flex-col"
    >
      {/* Portrait Image Container (Monk-E style clean 3:4 editorial framing) */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-neutral-100 mb-3.5">
        <img
          src={creator.image}
          alt={creator.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Subtle Dark Gradient on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Category Pill Top Left */}
        <div className="absolute top-3 left-3">
          <span className="inline-block bg-white/90 backdrop-blur-sm text-black text-[11px] font-medium px-2.5 py-1 rounded-full">
            {creator.category.split(' ')[0]}
          </span>
        </div>

        {/* Hover Quick View Action */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <div className="flex items-center gap-2 text-white text-xs font-medium">
            <span className="inline-flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full">
              <Instagram className="w-3 h-3" /> {creator.platforms.instagram}
            </span>
            {creator.platforms.youtube && (
              <span className="inline-flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full">
                <Youtube className="w-3 h-3" /> {creator.platforms.youtube}
              </span>
            )}
          </div>
          <span className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center shadow-md">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* Minimal Typography Below Card */}
      <div className="flex items-start justify-between gap-2 px-0.5">
        <div>
          <h3 className="font-display font-bold text-base sm:text-lg text-neutral-900 group-hover:text-black transition-colors leading-snug">
            {creator.name}
          </h3>
          <p className="text-xs text-neutral-500 mt-0.5">{creator.handle}</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-semibold text-neutral-900 block">
            {creator.followers}
          </span>
          <span className="text-[11px] text-neutral-400">Reach</span>
        </div>
      </div>
    </div>
  );
}
