'use client';

import { useRef, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  { text: "FIND didn't just sell our apartment; they orchestrated a bidding war that far exceeded our expectations. Absolute professionals.", author: "Michael Chen" },
  { text: "The level of transparency and hustle is unmatched. They found us an off-market gem when inventory was zero.", author: "Sarah & David Jenkins" },
  { text: "As a first-time buyer, the process was daunting. The team at FIND broke everything down, handled the board package, and secured the win.", author: "Elena Rodriguez" },
  { text: "I've worked with many brokers over the years. FIND operates on an entirely different level of market intelligence.", author: "James Sterling" },
  { text: "Their marketing strategy for our townhouse was cinematic. It sold in five days at the asking price.", author: "Theodore Vance" }
];

export function TestimonialSlider() {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 lg:py-32 text-white overflow-hidden relative" style={{ background: 'rgba(5,6,15,0.90)' }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-end justify-between mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight">
            Don&apos;t Take Our Word for It.
          </h2>
          <div className="hidden md:flex gap-4">
            <button onClick={() => scroll('left')} className="p-3 rounded-full border border-white/20 hover:bg-white/10 transition-colors" aria-label="Previous">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => scroll('right')} className="p-3 rounded-full border border-white/20 hover:bg-white/10 transition-colors" aria-label="Next">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbars cursor-grab"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {testimonials.map((item, index) => (
            <div 
              key={index} 
              className="min-w-[320px] md:min-w-[400px] flex-shrink-0 snap-start bg-black/40 p-10 md:p-12 rounded-2xl border border-white/10"
            >
              <div className="text-gold mb-6 text-4xl font-serif">"</div>
              <p className="text-lg md:text-xl font-light leading-relaxed text-white/90 mb-8 min-h-[120px]">
                {item.text}
              </p>
              <p className="text-sm font-bold uppercase tracking-wider text-white/50">
                — {item.author}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
