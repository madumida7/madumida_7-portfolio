import React from 'react';
import { motion } from 'motion/react';
import { CERTIFICATIONS_DATA, PERSONAL_INFO } from '../data/portfolioData';
import { Award, Compass, Target, Sparkles, CheckCircle2, ShieldCheck, ExternalLink } from 'lucide-react';

export const CertificationsGoalsSection: React.FC = () => {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-b from-transparent via-[#fff0f6]/50 to-transparent relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100/70 border border-pink-200 text-xs font-semibold text-[#831843]">
                <Award className="w-3.5 h-3.5 text-pink-600" />
                <span>Verified Credentials</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2d1120]">
                Professional Certifications
              </h2>
              <p className="text-xs sm:text-sm text-[#61364a]">
                Industry-recognized certifications in AI fundamentals, data science, and networking.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {CERTIFICATIONS_DATA.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="p-5 rounded-2xl glass-panel glass-panel-hover border border-pink-200/80 shadow-xs hover:shadow-md hover:border-pink-300 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-lg bg-pink-100 text-pink-700 flex items-center justify-center">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      {cert.certificateUrl && (
                        <a
                          href={cert.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-pink-700 hover:text-pink-900"
                          title="View Certificate PDF"
                        >
                          <span>Certificate</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <h3 className="font-serif text-sm font-bold text-[#2d1120] leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-[11px] text-[#6e3952]">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-pink-100/70">
                    <span className="text-[10px] font-semibold text-pink-800">
                      {cert.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Career Vision & Objectives */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100/70 border border-pink-200 text-xs font-semibold text-[#831843]">
                <Compass className="w-3.5 h-3.5 text-pink-600" />
                <span>Career Vision</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2d1120]">
                Career Objectives & Aspirations
              </h2>
              <p className="text-xs sm:text-sm text-[#61364a]">
                Focused milestones guiding technical depth and engineering impact.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {/* Short-Term Goal */}
              <div className="p-6 rounded-2xl glass-panel glass-panel-hover border border-pink-200/80 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-pink-800">
                    <Target className="w-4 h-4 text-pink-600" />
                    <span>Short-Term Objective (2026–2027)</span>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-pink-100 text-pink-800">
                    Immediate Target
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#3b1728] leading-relaxed font-normal">
                  "{PERSONAL_INFO.careerGoals.shortTerm}"
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-[#6e3550]">
                  <span className="text-[11px] font-medium text-[#793a58]">Target Roles:</span>
                  {["Full-Stack Developer", "AI / LLM Engineer", "Data & Analytics", "Software Engineer"].map((role) => (
                    <span key={role} className="px-2.5 py-0.5 rounded-md bg-white border border-pink-200 font-semibold text-[#2d1120] text-xs">
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              {/* Long-Term Goal */}
              <div className="p-6 rounded-2xl glass-panel glass-panel-hover border border-pink-200/80 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-800">
                    <Sparkles className="w-4 h-4 text-rose-600" />
                    <span>Long-Term Aspirations</span>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">
                    Sustained Impact
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#3b1728] leading-relaxed font-normal">
                  "{PERSONAL_INFO.careerGoals.longTerm}"
                </p>

                <div className="pt-1 flex items-center gap-2 text-xs text-emerald-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Committed to product excellence, domain depth, and user-focused AI.</span>
                </div>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
