const images = [
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1000&auto=format&fit=crop"
];

export function LifestyleGallery() {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden" style={{ background: 'rgba(8,9,18,0.85)' }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 tracking-tight">
            This isn&apos;t just about <span className="text-[#c9a84c] italic">real estate.</span>
          </h2>
          <p className="text-xl md:text-2xl font-light text-white/60 leading-relaxed">
            It&apos;s about identity. Progress. Getting unstuck and moving precisely toward the lifestyle you&apos;ve engineered.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((src, index) => (
            <div 
              key={index} 
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{ backgroundImage: `url(${src})` }}
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/0 transition-colors duration-500" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
