import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Github, Mail, ArrowUp, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-pink-200/80 bg-gradient-to-t from-[#ffe3ef]/90 via-[#fff0f6]/75 to-transparent backdrop-blur-md relative z-10 py-14 print:hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-pink-200/70">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-pink-600 via-rose-500 to-fuchsia-500 text-white flex items-center justify-center font-serif text-lg font-bold shadow-md shadow-pink-300/40 shrink-0">
              MD
            </div>
            <div className="space-y-1">
              <span className="font-serif text-xl font-bold text-[#2d1120] block">
                Madumida D.
              </span>
              <p className="text-xs text-[#61364a]">
                MCA Student · Full-Stack Developer · AI &amp; Data Enthusiast · Coimbatore, Tamil Nadu
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-panel border border-pink-200/80 shadow-xs">
            <Sparkles className="w-4 h-4 text-pink-500 shrink-0" />
            <p className="font-serif text-sm sm:text-base italic text-[#52293e]">
              "{PERSONAL_INFO.quotes.primary}"
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#61364a]">
          <span>© {new Date().getFullYear()} Madumida D. • Crafted with precision and purpose.</span>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl glass-panel hover:bg-white text-[#2d1120] border border-pink-200/80 transition-all hover:-translate-y-0.5 shadow-xs"
              title="GitHub Profile"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4 text-pink-700" />
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2.5 rounded-xl glass-panel hover:bg-white text-[#2d1120] border border-pink-200/80 transition-all hover:-translate-y-0.5 shadow-xs"
              title="Send Email"
              aria-label="Send Email"
            >
              <Mail className="w-4 h-4 text-pink-700" />
            </a>

            <button
              onClick={scrollToTop}
              id="footer-scroll-top-btn"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full glass-panel hover:bg-white text-[#831843] border border-pink-200/90 transition-all hover:-translate-y-0.5 shadow-xs cursor-pointer"
              title="Scroll to top"
            >
              <span className="text-xs font-semibold">Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-pink-600" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
