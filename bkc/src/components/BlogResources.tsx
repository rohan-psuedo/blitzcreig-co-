import Link from 'next/link';

const articles = [
  {
    date: "April 12, 2026",
    title: "The Shift: How Remote Work is Permanently Altering Outer Borough Valuations",
    excerpt: "An in-depth analysis of the rippling effects on residential property demand beyond the core urban centers.",
    image: "https://images.unsplash.com/photo-1503694978374-8a2fa686963a?q=80&w=800&auto=format&fit=crop"
  },
  {
    date: "March 28, 2026",
    title: "Navigating Co-op Board Interviews and Financial Requirements",
    excerpt: "Preparation is everything. Here is exactly what top-tier boards are scrutinizing in this quarter.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop"
  },
  {
    date: "March 15, 2026",
    title: "Interest Rates and Market Timing: Should You Lock In Now?",
    excerpt: "With the Federal Reserve's latest signaling, we break down the localized impact on mortgage rates.",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop"
  }
];

export function BlogResources() {
  return (
    <section className="py-24 lg:py-32 relative" style={{ background: 'rgba(5,6,15,0.88)' }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        
        <div className="flex justify-between items-end mb-16 border-b border-white/10 pb-6">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
            Blog &amp; Resources
          </h2>
          <Link href="/blog" className="hidden sm:block text-sm font-bold uppercase tracking-widest text-white/40 hover:text-[#c9a84c] transition-colors">
            View All Posts
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {articles.map((post, index) => (
            <article key={index} className="flex flex-col group cursor-pointer">
              <div className="aspect-[16/10] rounded-xl overflow-hidden mb-6 border border-white/10 shadow-md">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
              </div>
              <time className="text-xs font-bold text-[#c9a84c] uppercase tracking-widest mb-3">{post.date}</time>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#c9a84c] transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-white/50 font-light leading-relaxed mb-6 line-clamp-3">
                {post.excerpt}
              </p>
              <div className="mt-auto">
                <span className="text-sm font-bold uppercase tracking-widest pt-2 border-t border-white/10 w-full block text-white/40 group-hover:text-[#c9a84c] group-hover:border-[#c9a84c] transition-colors">
                  Read More
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
