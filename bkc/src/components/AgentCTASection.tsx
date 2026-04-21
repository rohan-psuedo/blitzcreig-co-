import Link from 'next/link';

export function AgentCTASection() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden" style={{ background: 'rgba(5,6,15,0.90)' }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Text Content */}
          <div className="max-w-xl order-2 lg:order-1">
            <p className="text-[#c9a84c] font-bold tracking-widest uppercase text-sm mb-6">For Agents</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8 tracking-tight leading-tight">
              Don&apos;t Rent Your Career. <span className="italic text-white/60">Own It.</span>
            </h2>
            <p className="text-lg text-white/50 leading-relaxed font-light mb-10">
              Join a brokerage built for the future. We provide our agents with equity, unmatched marketing support, and the proprietary technology required to dominate in today&apos;s hyper-competitive market. Stop splitting your success.
            </p>
            <Link 
              href="/join" 
              className="inline-flex border border-white/30 text-white px-8 py-3.5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-[#05060f] transition-all duration-300"
            >
              Join The Movement
            </Link>
          </div>

          {/* Stacked Images Layout */}
          <div className="relative h-[600px] order-1 lg:order-2">
            <div 
              className="absolute top-0 right-0 w-[80%] h-[70%] rounded-2xl bg-cover bg-center shadow-2xl z-10 border border-white/10"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop)' }}
            />
            <div 
              className="absolute bottom-0 left-0 w-[70%] h-[60%] rounded-2xl bg-cover bg-center shadow-xl z-20 border-4 border-[#05060f]/90"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1000&auto=format&fit=crop)' }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
