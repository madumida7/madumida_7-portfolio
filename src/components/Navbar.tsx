import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, FileText, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'approach', 'projects', 'skills', 'education', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Process', href: '#approach', id: 'approach' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Education', href: '#education', id: 'education' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 print:hidden ${
        isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
        {/* Zone 1: Monogram Crest + Wordmark */}
        <a
          href="#hero"
          id="nav-brand-logo"
          className="flex items-center gap-3 group shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 rounded-xl"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-600 via-rose-500 to-fuchsia-500 text-white flex items-center justify-center font-serif text-base font-bold shadow-md shadow-pink-300/50 group-hover:scale-105 transition-transform">
            MD
          </div>
          <div className="leading-tight">
            <span className="font-serif text-lg font-bold tracking-tight text-[#2d1120] group-hover:text-pink-700 transition-colors block whitespace-nowrap">
              Madumida D.
            </span>
            <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-widest text-pink-700/80">
              Full-Stack &amp; AI Portfolio
            </span>
          </div>
        </a>

        {/* Zone 2: Pill-Framed Center Glass Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1 p-1 rounded-full glass-panel border border-pink-200/80 shadow-xs"
          aria-label="Main Navigation"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                id={`nav-link-${item.id}`}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#592b41] hover:text-[#2d1120]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbarActivePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-600 to-rose-500 shadow-xs -z-0"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Highlighted Resume / CV Action */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            id="nav-resume-btn"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-gradient-to-r from-pink-600 to-rose-500 hover:from-pink-700 hover:to-rose-600 text-white shadow-md shadow-pink-300/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Curriculum Vitae</span>
            <Sparkles className="w-3 h-3 opacity-85" />
          </button>
        </div>

        {/* Tablet & Mobile Controls */}
        <div className="lg:hidden flex items-center gap-2 shrink-0">
          <button
            id="nav-resume-mobile-btn"
            onClick={onOpenResume}
            className="px-3.5 py-2 rounded-full text-xs font-semibold bg-gradient-to-r from-pink-600 to-rose-500 text-white shadow-xs whitespace-nowrap cursor-pointer"
          >
            Resume
          </button>
          <button
            id="nav-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl glass-panel border border-pink-200 text-[#2d1120] focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-nav px-6 py-4 mt-2 border-t border-pink-200/70">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-pink-100/90 text-pink-900 font-semibold'
                    : 'text-[#592b41] hover:bg-pink-50'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
