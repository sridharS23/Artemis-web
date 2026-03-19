import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Services', 'Portfolio', 'About', 'Contact'];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-lg shadow-lg border-b border-gray-200'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Logo variant={isScrolled ? 'dark' : 'light'} size="md" />

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`font-semibold transition-colors duration-200 ${
                  isScrolled
                    ? 'text-[#3A0CA3] hover:text-[#00D2FF]'
                    : 'text-white hover:text-[#00D2FF]'
                }`}
              >
                {link}
              </a>
            ))}
            <button className="px-6 py-2.5 bg-[#00D2FF] text-white rounded-xl font-semibold hover:bg-[#00B8E6] transition-all duration-300 shadow-lg shadow-[#00D2FF]/30 hover:shadow-xl hover:shadow-[#00D2FF]/40 hover:scale-105">
              Get Started
            </button>
          </div>

          <button
            className={`md:hidden p-2 ${isScrolled ? 'text-[#3A0CA3]' : 'text-white'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="block py-2 text-[#3A0CA3] hover:text-[#00D2FF] font-semibold transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
            <button className="w-full px-6 py-2.5 bg-[#00D2FF] text-white rounded-xl font-semibold hover:bg-[#00B8E6] transition-all duration-300">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
