import Link from 'next/link';

const services = [
  {
    title: "Buy",
    text: "Buy smarter with expert agents backed by mortgage, legal, and appraisal pros—dialed in to get you the best deal, fast. We've done this over 10,000 times, and we know what wins.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "Sell",
    text: "Sell fast, sell high. Your listing gets pro staging, strategic pricing, constant open houses, and agents who never stop working until the right buyer signs.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "Rent",
    text: "Access hidden rentals before they hit the market through agents who know every landlord in town. With decades of NYC experience, we unlock the best deals you won't find online.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000&auto=format&fit=crop"
  }
];

export function ServicesSection() {
  return (
    <section className="py-24 lg:py-32 relative" style={{ background: 'rgba(5,6,15,0.88)' }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-16 tracking-tight text-center">
          How FIND Can Help You
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group relative rounded-2xl overflow-hidden h-[500px] shadow-xl border border-white/10">
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${service.image})` }}
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <h3 className="text-3xl font-serif font-bold mb-4">{service.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed font-light mb-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  {service.text}
                </p>
                <div className="opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-75">
                  <Link href={`/${service.title.toLowerCase()}`} className="text-[#c9a84c] font-bold uppercase tracking-widest text-xs hover:text-white transition-colors">
                    Learn More →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
