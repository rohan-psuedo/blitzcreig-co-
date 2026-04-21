import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="text-white relative" style={{ background: 'rgba(5,6,15,0.95)' }}>
      
      {/* CTA Banner Segment */}
      <div className="pt-32 pb-24 border-b border-white/10 text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-10 tracking-tight">
            Find You. <br />
            <span className="text-white/70 italic font-light">We&apos;ll Help You Get There.</span>
          </h2>
          <Link 
            href="/contact" 
            className="inline-flex bg-gold text-background-darker px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300 shadow-xl"
          >
            Let&apos;s Get Started
          </Link>
        </div>
      </div>

      {/* Main Footer Data */}
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand & Address */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-serif font-bold text-2xl tracking-tighter block mb-6">
              FIND
            </Link>
            <address className="not-italic text-sm text-white/70 font-light leading-loose">
              Head Office<br/>
              5 West 37th Street, 12th Floor<br/>
              New York, NY 10018
            </address>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-white/10 pb-4 inline-block">Contact</h4>
            <div className="flex flex-col gap-4 text-sm font-light text-white/70">
              <a href="mailto:hello@findrealestate.com" className="hover:text-gold transition-colors">hello@findrealestate.com</a>
              <a href="tel:+12129949965" className="hover:text-gold transition-colors">+1 212 994 9965</a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-white/10 pb-4 inline-block">Navigate</h4>
            <div className="flex flex-col gap-3 text-sm font-light text-white/70">
              <Link href="/search" className="hover:text-gold transition-colors">Search</Link>
              <Link href="/agents" className="hover:text-gold transition-colors">Agents</Link>
              <Link href="/join" className="hover:text-gold transition-colors">Join</Link>
              <Link href="/about" className="hover:text-gold transition-colors">About Us</Link>
              <Link href="/portal" className="hover:text-gold transition-colors">Agent Portal</Link>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 border-b border-white/10 pb-4 inline-block">Stay Updated</h4>
            <form className="relative group">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-3.5 text-sm outline-none focus:border-gold transition-colors text-white placeholder:text-white/40"
                required
              />
              <button 
                type="submit" 
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-white text-black rounded-full hover:bg-gold hover:text-white transition-colors"
                aria-label="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/10 text-xs font-light text-white/40">
          <p>Copyright © 2026 FIND Real Estate. All rights reserved.</p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/fair-housing" className="hover:text-white transition-colors">Fair Housing Notice</Link>
            <Link href="/procedure" className="hover:text-white transition-colors">Operating Procedure</Link>
            <Link href="/press" className="hover:text-white transition-colors">Press</Link>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold uppercase">
            <a href="#" className="hover:text-white transition-colors">Facebook</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">YouTube</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
