import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO, ROBOTICS_QUALIFICATION } from '../data/portfolioData';
import { BookOpen, Globe2, Bot, Heart, Sparkles, CheckCircle2, Layers } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-16 space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100/70 border border-pink-200 text-xs font-semibold text-[#831843]">
            <Sparkles className="w-3.5 h-3.5 text-pink-600" />
            <span>Personal Journey &amp; Core Strengths</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2d1120] tracking-tight">
            About Me
          </h2>
          <p className="text-sm sm:text-base text-[#61364a]">
            An MCA scholar building end-to-end AI, full-stack web, and data visualization products with clarity and purpose.
          </p>
        </motion.div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Story Narrative & Core Strengths */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-pink-200/80 shadow-md space-y-5 text-[#3b1d2c] leading-relaxed">
              <h3 className="font-serif text-2xl font-bold text-[#2d1120] flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-pink-600" />
                <span>Curiosity, Consistency &amp; End-to-End Engineering</span>
              </h3>

              {PERSONAL_INFO.aboutStory.map((paragraph, index) => (
                <p key={index} className="text-[15px] sm:text-base leading-relaxed text-[#422332]">
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-pink-100 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-[#702d4d]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Full-Stack Web &amp; Cloud Deployment</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#702d4d]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>LLM, RAG &amp; Computer Vision</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#702d4d]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Industrial &amp; Teaching Exposure</span>
                </div>
              </div>
            </div>

            {/* 4 Core Strengths Grid */}
            <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-pink-200/80 shadow-md space-y-4">
              <h4 className="font-serif text-lg font-bold text-[#2d1120] flex items-center gap-2">
                <Layers className="w-4 h-4 text-pink-600" />
                <span>Core Technical Strengths</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {PERSONAL_INFO.coreStrengths.map((strength) => (
                  <motion.div
                    key={strength.title}
                    whileHover={{ y: -2 }}
                    className="p-4 rounded-2xl bg-pink-50/60 border border-pink-100/90 space-y-1 transition-shadow hover:shadow-xs"
                  >
                    <h5 className="text-xs font-bold uppercase tracking-wider text-pink-800">
                      {strength.title}
                    </h5>
                    <p className="text-xs text-[#4e2b3c] leading-relaxed">
                      {strength.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Key Pillars & Interdisciplinary Pursuits */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            
            {/* Japanese Language & Discipline Card */}
            <div className="p-6 sm:p-7 rounded-3xl glass-panel glass-panel-hover border border-pink-200/80 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-400 text-white flex items-center justify-center shadow-xs">
                  <Globe2 className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-100/80 text-amber-900 font-semibold text-xs border border-amber-200">
                  750+ Day Duolingo Streak
                </span>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-[#2d1120]">
                  Japanese Language Proficiency
                </h4>
                <p className="text-xs text-pink-700 font-medium mt-0.5">
                  Written Proficiency &amp; Daily Self-Discipline
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#4e2b3c] leading-relaxed">
                Maintaining a 750+ day Duolingo learning streak for Japanese (written proficiency), reflecting daily consistency, habit discipline, and openness to global technology collaborations.
              </p>

              <div className="pt-2 flex items-center gap-2 text-xs text-[#703450] bg-pink-50/60 p-2.5 rounded-xl border border-pink-100">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 shrink-0" />
                <span>"Consistency in small daily habits builds enduring strength."</span>
              </div>
            </div>

            {/* PG Diploma in Robotics Card */}
            <div className="p-6 sm:p-7 rounded-3xl glass-panel glass-panel-hover border border-pink-200/80 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-500 to-pink-500 text-white flex items-center justify-center shadow-xs">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-900 font-medium text-xs border border-purple-200">
                  {ROBOTICS_QUALIFICATION.status}
                </span>
              </div>

              <div>
                <h4 className="font-serif text-lg font-bold text-[#2d1120]">
                  {ROBOTICS_QUALIFICATION.title}
                </h4>
                <p className="text-xs text-purple-700 font-medium mt-0.5">
                  Interdisciplinary Automation &amp; System Logic
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#4e2b3c] leading-relaxed">
                {ROBOTICS_QUALIFICATION.description}
              </p>
            </div>

            {/* Interests Card */}
            <div className="p-6 rounded-3xl glass-panel border border-pink-200/80 shadow-sm space-y-3">
              <h4 className="font-serif text-base font-bold text-[#2d1120]">
                Core Interests &amp; Focus Areas
              </h4>
              <div className="flex flex-wrap gap-2">
                {['Artificial Intelligence & RAG', 'Full-Stack Web Development', 'Image Processing (OpenCV)', 'Data Visualization', 'Robotics & Automation'].map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1 rounded-lg bg-white/80 border border-pink-200/80 text-xs font-medium text-[#592b41]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
