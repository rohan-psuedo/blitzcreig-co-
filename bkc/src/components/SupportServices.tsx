import Link from 'next/link';

const supportItems = [
  {
    title: "Mortgage Services",
    text: "Seamless financing solutions through our trusted lending partners, ensuring competitive rates and rapid approvals.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Property Management",
    text: "End-to-end management for your investments. We handle tenants, maintenance, and compliance so you don't have to.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Construction and Real Estate Development",
    text: "From ground-up builds to gut renovations, our development arm executes projects with precision and speed.",
    image: "https://images.unsplash.com/photo-1541888081643-fc052fa9f451?q=80&w=800&auto=format&fit=crop"
  }
];

export function SupportServices() {
  return (
    <section className="py-24 lg:py-32 relative" style={{ background: 'rgba(8,9,18,0.92)' }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-16 tracking-tight text-center">
          Support Beyond Buying and Selling
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {supportItems.map((item, index) => (
            <div key={index} className="flex flex-col group">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 shadow-lg border border-white/10">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${item.image})` }}
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-3 min-h-[56px] flex items-center">{item.title}</h3>
              <p className="text-white/50 font-light leading-relaxed mb-6">{item.text}</p>
              <div className="mt-auto">
                <Link href="/services" className="text-sm font-bold uppercase tracking-widest text-white/40 hover:text-[#c9a84c] transition-colors">
                  Learn More
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
