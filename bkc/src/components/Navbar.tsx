import Link from 'next/link';
import { Menu } from 'lucide-react';

export function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full bg-transparent border-none py-4 transition-all text-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-serif font-bold text-2xl tracking-tighter hover:opacity-80 transition-opacity">
          FIND Real Estate
        </Link>
        
        {/* Center Links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {['Search', 'Agents', 'Join', 'Paperwork', 'Resources', 'About'].map((item) => (
            <Link key={item} href={`/${item.toLowerCase()}`} className="hover:text-gold transition-colors duration-200">
              {item}
            </Link>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <Link 
            href="/signin" 
            className="hidden sm:inline-flex border-2 border-white text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105"
          >
            Sign In
          </Link>
          <button className="lg:hidden p-2 text-white" aria-label="Open Menu">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}
