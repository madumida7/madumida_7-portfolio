import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, PROBLEM_SOLVING_STEPS } from '../data/portfolioData';
import { Sparkles, Compass, Layers, Palette, ShieldCheck } from 'lucide-react';

export const ProblemSolvingSection: React.FC = () => {
  const stepIcons = [Compass, Layers, Palette, ShieldCheck];

  return (
    <section id="approach" className="py-20 md:py-24 bg-gradient-to-b from-transparent via-[#ffeef5]/50 to-transparent relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-14 space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100/70 border border-pink-200 text-xs font-semibold text-[#831843]">
            <Sparkles className="w-3.5 h-3.5 text-pink-600" />
            <span>UI/UX &amp; Engineering Process</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2d1120] tracking-tight">
            Approach to Problem Solving
          </h2>
          <p className="text-sm sm:text-base text-[#61364a]">
            Bridging the vital gap between backend architecture and empathetic, elegant interfaces.
          </p>
        </motion.div>

        {/* Central Philosophy Quote Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto mb-14 p-6 sm:p-8 rounded-2xl glass-panel border border-pink-200/80 shadow-sm text-center"
        >
          <p className="font-serif text-lg sm:text-xl text-[#3b1527] italic leading-relaxed">
            "{PERSONAL_INFO.problemSolvingApproach}"
          </p>
          <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium text-pink-700">
            <span className="w-8 h-px bg-pink-300" />
            <span>Core Engineering Philosophy</span>
            <span className="w-8 h-px bg-pink-300" />
          </div>
        </motion.div>

        {/* Flowing SVG Process Ribbon behind Desktop Cards */}
        <div className="relative">
          <svg
            className="hidden lg:block absolute top-1/2 left-0 w-full h-16 -translate-y-1/2 pointer-events-none z-0 opacity-75"
            viewBox="0 0 1200 60"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M 60 30 Q 220 5, 380 30 T 700 30 T 1140 30"
              stroke="url(#processFlowGrad)"
              strokeWidth="2.5"
              className="animate-flow-dash"
            />
            <defs>
              <linearGradient id="processFlowGrad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f472b6" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#ec4899" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#fb7185" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>

          {/* 4-Step Breakdown Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {PROBLEM_SOLVING_STEPS.map((item, idx) => {
              const Icon = stepIcons[idx] || Sparkles;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="p-6 rounded-2xl glass-panel border border-pink-200/80 shadow-sm hover:shadow-md hover:border-pink-300 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-2xl font-bold text-pink-400/80 group-hover:text-pink-600 transition-colors">
                        {item.step}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-pink-50 text-pink-700 flex items-center justify-center border border-pink-200/60 group-hover:bg-pink-500 group-hover:text-white transition-colors duration-300">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="font-serif text-base font-bold text-[#2d1120] mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-[#552c3f] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-pink-100/60 flex items-center gap-1.5 text-[11px] font-medium text-pink-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                    <span>Phase {idx + 1} Execution</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
