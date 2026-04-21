import Link from 'next/link';

const steps = [
  {
    number: "1",
    title: "Talk to a Real Human",
    description: "Connect with an expert agent who knows the nuances of your desired neighborhood."
  },
  {
    number: "2",
    title: "Get Clarity",
    description: "Receive a tailored strategy, transparent pricing, and absolute honesty about the market."
  },
  {
    number: "3",
    title: "Move Forward",
    description: "Execute effortlessly. We handle the heavy lifting while you prepare for what's next."
  }
];

export function RealEstateRewired() {
  return (
    <section className="py-24 lg:py-32 relative" style={{ background: 'rgba(8,9,18,0.92)' }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        {/* Header & CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
              Real Estate, <span className="italic text-white/60">Rewired.</span>
            </h2>
          </div>
          <div>
            <Link 
              href="/search" 
              className="inline-flex bg-white text-[#05060f] px-8 py-3.5 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[#c9a84c] hover:text-black transition-colors duration-300"
            >
              Start Your Search
            </Link>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col border-t border-white/10 pt-8">
              <span className="text-6xl font-serif font-bold text-[#c9a84c]/25 mb-6">0{step.number}</span>
              <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-white/50 leading-relaxed font-light">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
