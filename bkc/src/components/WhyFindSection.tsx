import { Play } from 'lucide-react';

export function WhyFindSection() {
  return (
    <section className="py-24 lg:py-32 relative" style={{ background: 'rgba(5,6,15,0.88)' }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Text Content */}
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 tracking-tight">
              Why FIND
            </h2>
            <p className="text-xl md:text-2xl text-white/60 font-light leading-relaxed mb-8">
              Your life&apos;s changing. Don&apos;t just find a place — find what&apos;s next.
            </p>
            <p className="text-base text-white/50 leading-relaxed">
              We understand that moving isn&apos;t just about crossing city limits; it&apos;s about stepping into a new era of your life. Our expert agents are dialed in to get you exactly what you need, exactly when you need it, with absolute transparency.
            </p>
          </div>

          {/* Video Placeholder */}
          <div className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer shadow-2xl border border-white/10">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 transform transition-transform duration-300 group-hover:scale-110">
                <Play className="w-8 h-8 text-white fill-white ml-1" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
