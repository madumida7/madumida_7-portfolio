import React from 'react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  ArrowRight, FileText, Sparkles, MapPin, GraduationCap,
  Flame, Code, ExternalLink, BarChart3, Bot, Briefcase, Award
} from 'lucide-react';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const spotlightMetrics = [
    { label: 'Postgraduate MCA', value: '84.50%', sub: 'GRD College (2025–27)', href: '#education', icon: GraduationCap },
    { label: 'Undergraduate BCA', value: '88.70%', sub: 'Distinction Graduate', href: '#education', icon: Award },
    { label: 'Deployed & AI Apps', value: '4 Projects', sub: 'RAG, CV & Recharts', href: '#projects', icon: Sparkles },
    { label: 'Industrial Intern', value: 'Roots India', sub: 'SAP & Power BI', href: '#experience', icon: Briefcase },
    { label: 'Japanese Streak', value: '750+ Days', sub: 'Written Proficiency', href: '#about', icon: Flame },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-0.5rem)] flex flex-col justify-center pt-28 pb-14 lg:pt-28 lg:pb-12 overflow-hidden"
    >
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-8 lg:px-12 relative z-10 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          
          {/* Left Column: Core Narrative & Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col gap-5 sm:gap-6"
          >
            
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel highlight-frame text-xs font-semibold text-[#831843] w-fit shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Open to Internships &amp; Entry-Level Software / AI Roles</span>
            </div>

            {/* Main Headline with Classical Serif Typography */}
            <div className="space-y-2.5">
              <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-pink-700 font-sans">
                Portfolio &amp; Academic Journey
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-bold tracking-tight text-[#2d1120] leading-[1.1]">
                Madumida{' '}
                <span className="bg-gradient-to-r from-pink-700 via-rose-600 to-fuchsia-600 bg-clip-text text-transparent">
                  D.
                </span>
              </h1>
              <h2 className="text-base sm:text-xl font-semibold text-pink-800/90 font-sans">
                {PERSONAL_INFO.title}
              </h2>
            </div>

            {/* Tagline Callout */}
            <blockquote className="border-l-2 border-pink-400 pl-4 py-1.5 italic text-[#612440] font-serif text-base sm:text-lg leading-relaxed bg-white/55 backdrop-blur-xs rounded-r-xl shadow-2xs">
              "{PERSONAL_INFO.tagline}"
            </blockquote>

            {/* Narrative Intro */}
            <p className="text-[#4a2e3b] text-sm sm:text-base lg:text-[17px] leading-relaxed font-normal max-w-2xl">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Location & Institution Badges */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#6e3952]">
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass-panel border border-pink-200/70">
                <GraduationCap className="w-3.5 h-3.5 text-pink-600" />
                <span>Dr. G. R. Damodaran College of Science, Coimbatore</span>
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass-panel border border-pink-200/70">
                <MapPin className="w-3.5 h-3.5 text-pink-600" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#projects"
                id="hero-view-work-btn"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-pink-600 to-rose-500 hover:from-pink-700 hover:to-rose-600 text-white shadow-lg shadow-pink-300/45 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
              >
                <span>Explore Featured Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                id="hero-resume-btn"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold bg-white/90 hover:bg-white text-[#831843] border border-pink-200/90 shadow-xs hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-pink-600" />
                <span>Curriculum Vitae</span>
              </button>

              <a
                href="#contact"
                id="hero-contact-btn"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-[#702447] hover:text-[#3b1225] hover:bg-pink-100/60 transition-colors"
              >
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Visual Showcase Frame & Live Launches */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Subtle UI/UX Architectural Corner Brackets */}
            <div className="hidden sm:block absolute -top-2.5 -left-2.5 w-6 h-6 border-t-2 border-l-2 border-pink-400/70 rounded-tl-lg pointer-events-none" />
            <div className="hidden sm:block absolute -top-2.5 -right-2.5 w-6 h-6 border-t-2 border-r-2 border-rose-400/70 rounded-tr-lg pointer-events-none" />
            <div className="hidden sm:block absolute -bottom-2.5 -left-2.5 w-6 h-6 border-b-2 border-l-2 border-rose-400/70 rounded-bl-lg pointer-events-none" />
            <div className="hidden sm:block absolute -bottom-2.5 -right-2.5 w-6 h-6 border-b-2 border-r-2 border-fuchsia-400/70 rounded-br-lg pointer-events-none" />

            {/* Flowing Ambient Backing Glow */}
            <motion.div
              animate={{ scale: [1, 1.04, 1], opacity: [0.6, 0.9, 0.6] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-pink-200/70 via-rose-100/45 to-fuchsia-100/35 blur-2xl -z-10"
            />

            <div className="relative rounded-3xl p-6 sm:p-7 glass-panel highlight-frame shadow-xl space-y-5">
              
              {/* Profile Card Header */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <motion.div
                    whileHover={{ rotate: [0, -3, 3, 0], scale: 1.04 }}
                    transition={{ duration: 0.4 }}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-pink-600 via-rose-400 to-fuchsia-400 text-white flex items-center justify-center font-serif text-2xl sm:text-3xl font-bold shadow-md shadow-pink-300/60"
                  >
                    MD
                  </motion.div>
                  <div className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-white border border-pink-200 flex items-center justify-center shadow-xs">
                    <Sparkles className="w-3.5 h-3.5 text-pink-600" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl font-bold text-[#2d1120]">
                      Madumida D.
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-pink-100 text-pink-800 border border-pink-200">
                      Coimbatore
                    </span>
                  </div>
                  <p className="text-xs text-pink-700 font-semibold mt-0.5">
                    MCA Scholar (2025–2027) • 84.50%
                  </p>
                  <p className="text-xs text-[#6e4659] mt-0.5">
                    React, TypeScript, FastAPI/Flask, RAG &amp; OpenCV
                  </p>
                </div>
              </div>

              {/* Verified Highlights Grid */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <motion.div whileHover={{ y: -2 }} className="p-3 rounded-xl bg-pink-50/75 border border-pink-100/90 transition-shadow hover:shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-pink-700 block">
                    BCA Distinction
                  </span>
                  <span className="font-serif text-xl font-bold text-[#2d1120]">
                    88.70%
                  </span>
                  <p className="text-[11px] text-[#6e4659] mt-0.5">
                    St. Joseph's College (2022–25)
                  </p>
                </motion.div>

                <motion.div whileHover={{ y: -2 }} className="p-3 rounded-xl bg-rose-50/75 border border-rose-100/90 transition-shadow hover:shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 block">
                    AI &amp; Full-Stack
                  </span>
                  <span className="font-serif text-xl font-bold text-[#2d1120]">
                    4 Projects
                  </span>
                  <p className="text-[11px] text-[#6e4659] mt-0.5">
                    RAG, Recharts, Flask &amp; CV
                  </p>
                </motion.div>

                <motion.div whileHover={{ y: -2 }} className="p-3 rounded-xl bg-amber-50/75 border border-amber-100/90 transition-shadow hover:shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
                      Japanese
                    </span>
                    <Flame className="w-3.5 h-3.5 text-amber-600" />
                  </div>
                  <span className="font-serif text-xl font-bold text-[#2d1120]">
                    750+ Days
                  </span>
                  <p className="text-[11px] text-[#6e4659] mt-0.5">
                    Duolingo Streak (Written)
                  </p>
                </motion.div>

                <motion.div whileHover={{ y: -2 }} className="p-3 rounded-xl bg-purple-50/75 border border-purple-100/90 transition-shadow hover:shadow-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-800 block">
                    Interdisciplinary
                  </span>
                  <span className="font-serif text-xl font-bold text-[#2d1120]">
                    PGD Robotics
                  </span>
                  <p className="text-[11px] text-[#6e4659] mt-0.5">
                    Currently Pursuing
                  </p>
                </motion.div>
              </div>

              {/* Live Deployed Applications */}
              <div className="pt-2 border-t border-pink-100 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#743553] pb-0.5">
                  <span>Live Deployments &amp; Interactive Notebooks</span>
                  <span className="text-emerald-600 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Online
                  </span>
                </div>

                <a
                  href="https://colab.research.google.com/github/madumida7/job-application-AI-AGENT/blob/main/Job_Application_Agent.ipynb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-white/80 hover:bg-white border border-pink-200/80 group transition-all hover:translate-x-0.5 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-fuchsia-100 text-fuchsia-700 flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#2d1120] group-hover:text-pink-700 transition-colors">
                        Job Application Agent AI
                      </p>
                      <p className="text-[11px] text-[#74455b]">
                        Interactive Google Colab Notebook
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-pink-500 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <a
                  href="https://trendscope-uohq.onrender.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-white/80 hover:bg-white border border-pink-200/80 group transition-all hover:translate-x-0.5 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center">
                      <BarChart3 className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#2d1120] group-hover:text-pink-700 transition-colors">
                        TrendScope – Data &amp; Prediction Platform
                      </p>
                      <p className="text-[11px] text-[#74455b]">
                        Live on Render
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-pink-500 group-hover:translate-x-0.5 transition-transform" />
                </a>

                <a
                  href="https://c-tone-pro-562617068063.asia-southeast1.run.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-white/80 hover:bg-white border border-pink-200/80 group transition-all hover:translate-x-0.5 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-pink-100 text-pink-700 flex items-center justify-center">
                      <Code className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#2d1120] group-hover:text-pink-700 transition-colors">
                        C-Tone Pro – AI Beauty Intelligence
                      </p>
                      <p className="text-[11px] text-[#74455b]">
                        Live on Google Cloud Run
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-pink-500 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>

            </div>
          </motion.div>

        </div>

        {/* Full-Screen Bottom Spotlight Credential Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
        >
          {spotlightMetrics.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                className="group p-3.5 rounded-2xl glass-panel glass-panel-hover border border-pink-200/80 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-100 to-rose-100 text-pink-700 flex items-center justify-center shrink-0 group-hover:from-pink-600 group-hover:to-rose-500 group-hover:text-white transition-all">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7a3f59] block truncate">
                    {item.label}
                  </span>
                  <span className="font-serif text-sm sm:text-base font-bold text-[#2d1120] block leading-tight">
                    {item.value}
                  </span>
                  <span className="text-[10px] text-[#6e4659] block truncate">
                    {item.sub}
                  </span>
                </div>
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
