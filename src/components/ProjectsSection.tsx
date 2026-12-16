import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PROJECTS_DATA, EXPERIENCE_DATA } from '../data/portfolioData';
import { 
  ExternalLink, Sparkles, Check, Layers, Lightbulb, 
  Award, Palette, ArrowUpRight, Briefcase, Calendar, MapPin, Bot, BarChart3,
  FileText, Database, Zap, TrendingUp, Cpu, Activity
} from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  // Interactive Job Application Agent AI Pipeline Stage
  const [activeRagStage, setActiveRagStage] = useState<number>(0);

  // Interactive TrendScope Dashboard View Toggle
  const [trendTab, setTrendTab] = useState<'chart' | 'insights'>('chart');

  const ragPipelineStages = [
    {
      step: '01',
      label: 'Resume Parse',
      icon: FileText,
      summary: 'Extracts structured skills, education, project impact, and role history from candidate PDF resumes into semantic chunks.'
    },
    {
      step: '02',
      label: 'FAISS + RAG',
      icon: Database,
      summary: 'Embeds candidate context into a FAISS vector index with LangChain so every recommendation remains grounded in real experience.'
    },
    {
      step: '03',
      label: 'Groq LPU',
      icon: Zap,
      summary: 'Runs ultra-low-latency LLM inference on Groq LPU hardware to evaluate job fit and estimate competitive salary ranges.'
    },
    {
      step: '04',
      label: 'Gradio UI Output',
      icon: Sparkles,
      summary: 'Renders live job discovery cards, salary benchmarks, and a tailored outreach pitch inside an interactive Gradio workspace.'
    }
  ];

  // Interactive C-Tone Pro Demo State
  const sampleSkinTones = [
    {
      id: 'warm-honey',
      name: 'Warm Honey / Dusky Medium',
      hex: '#c68b59',
      undertone: 'Warm Golden',
      foundation: 'Caramel Glow #42 (Warm)',
      lipstick: ['Terracotta Rose', 'Spiced Cinnamon', 'Warm Nude'],
      dressPalette: ['Royal Emerald Green', 'Deep Mustard Gold', 'Rich Maroon'],
      confidenceBoost: '94% Tone Harmonization Match'
    },
    {
      id: 'radiant-almond',
      name: 'Radiant Deep Almond',
      hex: '#8d5524',
      undertone: 'Neutral Warm',
      foundation: 'Rich Mocha #56 (Deep)',
      lipstick: ['Plum Berry', 'Dark Chocolate Wine', 'Ruby Crimson'],
      dressPalette: ['Bright Ochre', 'Vibrant Fuchsia', 'Pure Cobalt Blue'],
      confidenceBoost: '96% Tone Harmonization Match'
    },
    {
      id: 'golden-sand',
      name: 'Golden Sand / Wheatish',
      hex: '#d99e69',
      undertone: 'Peach Golden',
      foundation: 'Golden Beige #28 (Neutral)',
      lipstick: ['Soft Peach Coral', 'Warm Rosewood', 'Mocha Buff'],
      dressPalette: ['Peacock Blue', 'Earthy Terracotta', 'Coral Pink'],
      confidenceBoost: '92% Tone Harmonization Match'
    },
    {
      id: 'fair-rose',
      name: 'Fair Radiant Rosy',
      hex: '#f1c29b',
      undertone: 'Cool Rosy',
      foundation: 'Porcelain Petal #14 (Cool)',
      lipstick: ['Petal Mauve', 'Dusty Berry Pink', 'Soft Cranberry'],
      dressPalette: ['Pastel Lavender', 'Sage Mint', 'Wine Burgundy'],
      confidenceBoost: '93% Tone Harmonization Match'
    }
  ];

  const [selectedTone, setSelectedTone] = useState(sampleSkinTones[0]);

  const filteredProjects = activeCategory === 'All' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14 space-y-3"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-pink-100/70 border border-pink-200 text-xs font-semibold text-[#831843]">
            <Sparkles className="w-3.5 h-3.5 text-pink-600" />
            <span>Featured Technical Projects & Work Experience</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2d1120] tracking-tight">
            Projects & Experience
          </h2>
          <p className="text-sm sm:text-base text-[#61364a]">
            End-to-end applications across Generative AI & RAG, interactive data dashboards, computer vision, and industrial analytics.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {['All', 'AI & LLM', 'Data & Analytics', 'Full-Stack Web'].map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'bg-white/80 text-[#592b41] hover:bg-pink-100/60 border border-pink-200/70'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-pink-600 shadow-xs -z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects List */}
        <div className="space-y-12">

          {/* 1. JOB APPLICATION AGENT AI */}
          {filteredProjects.some(p => p.id === 'job-application-agent-ai') && (() => {
            const proj = PROJECTS_DATA.find(p => p.id === 'job-application-agent-ai')!;
            const activeStage = ragPipelineStages[activeRagStage];
            return (
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl glass-panel highlight-frame border border-pink-200/90 shadow-lg overflow-hidden"
              >
                <div className="bg-gradient-to-r from-fuchsia-600 via-pink-500 to-rose-400 text-white px-6 py-3.5 sm:px-8 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs font-medium uppercase tracking-wider backdrop-blur-xs">
                      {proj.badge}
                    </span>
                    <span className="text-xs font-medium text-pink-50 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {proj.period}
                    </span>
                  </div>
                  {proj.liveLink ? (
                    <a
                      href={proj.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#831843] text-xs font-bold shadow-xs hover:bg-pink-50 transition-colors"
                    >
                      <span>{proj.liveLabel || 'Open Colab Notebook'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs font-semibold bg-white/15 px-3 py-1 rounded-full">
                      Groq LPU + LangChain + FAISS
                    </span>
                  )}
                </div>

                <div className="p-6 sm:p-10 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-8 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-pink-700">
                        <Bot className="w-4 h-4" />
                        <span>{proj.subtitle}</span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2d1120]">
                        {proj.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#52293e] leading-relaxed">
                        {proj.description}
                      </p>
                    </div>
                    <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
                      {proj.techStack.map((tech) => (
                        <span key={tech} className="px-3 py-1 rounded-lg bg-pink-100/70 border border-pink-200/80 text-xs font-semibold text-[#831843]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive UI/UX RAG Pipeline Flow Showcase */}
                  <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-fuchsia-50/80 via-pink-50/50 to-white border border-pink-200/80 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-fuchsia-800 flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-fuchsia-600" />
                        Interactive UI/UX RAG Workflow Architecture
                      </span>
                      <span className="text-[11px] text-[#703b54] italic">
                        Select any stage to inspect data flow
                      </span>
                    </div>

                    <div className="relative">
                      {/* Flowing SVG connector across stages on desktop */}
                      <div className="hidden md:block absolute top-1/2 left-10 right-10 -translate-y-1/2 pointer-events-none z-0">
                        <svg className="w-full h-6 overflow-visible" viewBox="0 0 600 24" preserveAspectRatio="none">
                          <path
                            d="M 0 12 Q 150 2 300 12 T 600 12"
                            fill="none"
                            stroke="#d946ef"
                            strokeOpacity="0.45"
                            strokeWidth="2"
                            className="animate-flow-dash"
                          />
                        </svg>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 relative z-10">
                        {ragPipelineStages.map((stage, idx) => {
                          const StageIcon = stage.icon;
                          const isSelected = activeRagStage === idx;
                          return (
                            <motion.button
                              key={stage.step}
                              type="button"
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setActiveRagStage(idx)}
                              className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                                isSelected
                                  ? 'bg-white border-fuchsia-400 shadow-md ring-2 ring-fuchsia-200/70'
                                  : 'bg-white/75 border-pink-200/70 hover:bg-white'
                              }`}
                            >
                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? 'bg-gradient-to-tr from-fuchsia-600 to-pink-500 text-white'
                                  : 'bg-pink-100 text-pink-700'
                              }`}>
                                <StageIcon className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-fuchsia-600 block">
                                  Stage {stage.step}
                                </span>
                                <span className="text-xs font-bold text-[#2d1120] truncate block">
                                  {stage.label}
                                </span>
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <motion.div
                      key={activeStage.step}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="p-3.5 rounded-xl bg-white/90 border border-fuchsia-100 text-xs text-[#4b2036] flex items-start gap-2.5"
                    >
                      <span className="px-2 py-0.5 rounded-md bg-fuchsia-100 text-fuchsia-800 font-bold text-[10px] shrink-0 mt-0.5">
                        {activeStage.step} • {activeStage.label}
                      </span>
                      <span className="leading-relaxed">{activeStage.summary}</span>
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {proj.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 p-4 rounded-2xl bg-white/75 border border-pink-100/90">
                        <div className="w-4 h-4 rounded-full bg-pink-100 text-pink-700 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="text-xs sm:text-[13px] text-[#412130] leading-relaxed">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-fuchsia-50/60 border border-fuchsia-200/60 flex items-start gap-3">
                    <Lightbulb className="w-4 h-4 text-fuchsia-600 shrink-0 mt-0.5" />
                    <p className="text-xs text-[#4b2036]">
                      <span className="font-bold text-[#2d1120]">Architecture Impact: </span>
                      {proj.outcomeOrImpact}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-pink-100">
                    <div className="flex items-center gap-2 text-xs text-[#703450]">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Interactive Gradio + Groq LPU notebook on Google Colab</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {proj.githubLink && (
                        <a
                          href={proj.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-pink-200 hover:bg-pink-50 text-[#831843] text-xs font-semibold shadow-xs transition-colors"
                        >
                          <span>GitHub Repo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {proj.liveLink && (
                        <a
                          href={proj.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-xs font-semibold shadow-xs transition-colors"
                        >
                          <span>{proj.liveLabel || 'Open Colab Notebook'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}

          {/* 2. TRENDSCOPE */}
          {filteredProjects.some(p => p.id === 'trendscope') && (() => {
            const proj = PROJECTS_DATA.find(p => p.id === 'trendscope')!;
            return (
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl glass-panel highlight-frame border border-pink-200/90 shadow-lg overflow-hidden"
              >
                <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white px-6 py-3.5 sm:px-8 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs font-medium uppercase tracking-wider backdrop-blur-xs">
                      {proj.badge}
                    </span>
                    <span className="text-xs font-medium text-pink-50 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {proj.period}
                    </span>
                  </div>
                  {proj.liveLink && (
                    <a
                      href={proj.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#831843] text-xs font-bold shadow-xs hover:bg-pink-50 transition-colors"
                    >
                      <span>{proj.liveLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="p-6 sm:p-10 space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-8 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-rose-700">
                        <BarChart3 className="w-4 h-4" />
                        <span>{proj.subtitle}</span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2d1120]">
                        {proj.title} – {proj.subtitle}
                      </h3>
                      <p className="text-sm sm:text-base text-[#52293e] leading-relaxed">
                        {proj.description}
                      </p>
                    </div>
                    <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
                      {proj.techStack.map((tech) => (
                        <span key={tech} className="px-3 py-1 rounded-lg bg-rose-50 border border-rose-200/80 text-xs font-semibold text-[#831843]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Interactive UI/UX Dashboard Mockup Preview */}
                  <div className="rounded-2xl bg-gradient-to-br from-rose-50/90 via-pink-50/40 to-white border border-rose-200/80 overflow-hidden shadow-xs">
                    {/* Mockup Window Header */}
                    <div className="px-4 py-2.5 bg-white/80 border-b border-rose-100 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-300" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
                        </div>
                        <span className="text-[11px] font-mono text-[#703b54] ml-2">
                          trendscope-uohq.onrender.com — UI/UX Preview
                        </span>
                      </div>
                      <div className="flex items-center gap-1 bg-rose-100/60 p-0.5 rounded-full border border-rose-200/70">
                        <button
                          type="button"
                          onClick={() => setTrendTab('chart')}
                          className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                            trendTab === 'chart'
                              ? 'bg-rose-600 text-white shadow-xs'
                              : 'text-[#612844] hover:text-rose-700'
                          }`}
                        >
                          Trend Chart
                        </button>
                        <button
                          type="button"
                          onClick={() => setTrendTab('insights')}
                          className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                            trendTab === 'insights'
                              ? 'bg-rose-600 text-white shadow-xs'
                              : 'text-[#612844] hover:text-rose-700'
                          }`}
                        >
                          Smart Insights
                        </button>
                      </div>
                    </div>

                    {/* Mockup Interactive Body */}
                    <div className="p-4 sm:p-5">
                      {trendTab === 'chart' ? (
                        <motion.div
                          key="chart"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                        >
                          <div className="md:col-span-8 bg-white/90 rounded-xl p-3.5 border border-rose-100">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[11px] font-bold text-[#2d1120] flex items-center gap-1.5">
                                <TrendingUp className="w-3.5 h-3.5 text-rose-500" />
                                Dynamic Recharts Predictive Curve
                              </span>
                              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                                +18.4% Projected Growth
                              </span>
                            </div>
                            <svg className="w-full h-24" viewBox="0 0 400 90" fill="none">
                              <defs>
                                <linearGradient id="trendAreaFill" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.28" />
                                  <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.02" />
                                </linearGradient>
                              </defs>
                              <path
                                d="M 10 72 C 65 65, 95 45, 145 50 C 195 55, 235 28, 285 30 C 335 32, 360 14, 390 12 L 390 86 L 10 86 Z"
                                fill="url(#trendAreaFill)"
                              />
                              <motion.path
                                d="M 10 72 C 65 65, 95 45, 145 50 C 195 55, 235 28, 285 30 C 335 32, 360 14, 390 12"
                                stroke="#e11d48"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                initial={{ pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, ease: 'easeOut' }}
                              />
                              <path
                                d="M 285 30 C 325 26, 355 10, 390 6"
                                stroke="#f59e0b"
                                strokeWidth="2"
                                className="animate-flow-dash"
                              />
                              <circle cx="145" cy="50" r="3.5" fill="#e11d48" />
                              <circle cx="285" cy="30" r="3.5" fill="#e11d48" />
                              <circle cx="390" cy="12" r="4" fill="#f59e0b" />
                            </svg>
                          </div>
                          <div className="md:col-span-4 space-y-2">
                            <div className="p-2.5 rounded-xl bg-white/90 border border-rose-100">
                              <span className="text-[10px] text-[#703b54] block">AlaSQL Query Latency</span>
                              <span className="text-sm font-bold text-[#2d1120]">14 ms (In-Browser)</span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-white/90 border border-rose-100">
                              <span className="text-[10px] text-[#703b54] block">Dataset Profiling</span>
                              <span className="text-sm font-bold text-rose-700">Auto Schema & Outliers</span>
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="insights"
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                        >
                          {[
                            { title: 'Top Seasonality Signal', value: 'Q3 Peak +24%', tone: 'bg-rose-50 border-rose-200 text-rose-800' },
                            { title: 'Anomaly Detection', value: '2 Variance Spikes', tone: 'bg-amber-50 border-amber-200 text-amber-800' },
                            { title: 'Prediction Confidence', value: '91.6% R² Fit', tone: 'bg-emerald-50 border-emerald-200 text-emerald-800' }
                          ].map((card) => (
                            <div key={card.title} className={`p-3 rounded-xl border ${card.tone}`}>
                              <span className="text-[10px] font-semibold uppercase tracking-wider block opacity-80">
                                {card.title}
                              </span>
                              <span className="text-sm font-bold block mt-1">{card.value}</span>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {proj.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 p-4 rounded-2xl bg-white/75 border border-pink-100/90">
                        <div className="w-4 h-4 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="text-xs sm:text-[13px] text-[#412130] leading-relaxed">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-pink-100">
                    <div className="flex items-center gap-2 text-xs text-[#703450]">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Deployed live at trendscope-uohq.onrender.com</span>
                    </div>
                    {proj.liveLink && (
                      <a
                        href={proj.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-xs transition-colors"
                      >
                        <span>Visit TrendScope Live</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })()}

          {/* 3. PRODUCTION INTELLIGENCE DASHBOARD */}
          {filteredProjects.some(p => p.id === 'production-intelligence-dashboard') && (() => {
            const proj = PROJECTS_DATA.find(p => p.id === 'production-intelligence-dashboard')!;
            return (
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl glass-panel border border-pink-200/90 shadow-md p-6 sm:p-10 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold border border-amber-200">
                      {proj.badge}
                    </span>
                    <span className="text-xs text-[#743553] font-medium flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {proj.period}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {proj.techStack.map((tech) => (
                      <span key={tech} className="px-2.5 py-0.5 rounded-md bg-white border border-pink-200 text-xs font-medium text-[#5c233e]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-[#2d1120]">
                    {proj.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#52293e] leading-relaxed">
                    {proj.description}
                  </p>
                </div>

                {/* Production Scheduling & Forecasting Visual UI Preview */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-amber-50/70 via-pink-50/40 to-white border border-amber-200/70 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  <div className="md:col-span-7 space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-bold text-[#2d1120]">
                      <span className="flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-amber-600" />
                        Live Production Line Scheduling & Load
                      </span>
                      <span className="text-[10px] font-medium text-[#743553]">MySQL Simulation</span>
                    </div>
                    {[
                      { line: 'Assembly Line A', load: '86%', width: '86%' },
                      { line: 'CNC Machining B', load: '72%', width: '72%' },
                      { line: 'Quality Packaging C', load: '91%', width: '91%' }
                    ].map((bar, i) => (
                      <div key={bar.line} className="space-y-1">
                        <div className="flex justify-between text-[11px] font-medium text-[#52293e]">
                          <span>{bar.line}</span>
                          <span className="font-bold text-amber-800">{bar.load}</span>
                        </div>
                        <div className="h-2 rounded-full bg-amber-100/80 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: bar.width }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: i * 0.12 }}
                            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-rose-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="md:col-span-5 bg-white/85 rounded-xl p-3.5 border border-amber-100 space-y-1.5">
                    <span className="text-[11px] font-bold text-[#2d1120] block">
                      Demand Forecast Curve
                    </span>
                    <svg className="w-full h-16" viewBox="0 0 220 56" fill="none">
                      <motion.path
                        d="M 8 44 Q 42 36, 74 30 T 140 20 T 212 10"
                        stroke="#d97706"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1 }}
                      />
                      <path
                        d="M 140 20 Q 176 16, 212 10"
                        stroke="#e11d48"
                        strokeWidth="2"
                        className="animate-flow-dash"
                      />
                    </svg>
                    <span className="text-[10px] text-[#703b54] block">
                      Flask forecast pipeline projecting upcoming shift capacity
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {proj.highlights.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-4 rounded-2xl bg-pink-50/50 border border-pink-100">
                      <Check className="w-4 h-4 text-pink-600 mt-0.5 shrink-0" />
                      <span className="text-xs text-[#412130] leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/60 flex items-center gap-2 text-xs text-[#52293e]">
                  <Award className="w-4 h-4 text-amber-600 shrink-0" />
                  <span><strong className="text-[#2d1120]">Outcome:</strong> {proj.outcomeOrImpact}</span>
                </div>
              </motion.div>
            );
          })()}

          {/* 4. C-TONE PRO (FLAGSHIP SHOWCASE WITH INTERACTIVE DEMO) */}
          {filteredProjects.some(p => p.id === 'c-tone-pro') && (
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl glass-panel highlight-frame border border-pink-200/90 shadow-xl overflow-hidden"
            >
              
              {/* Top Banner Bar */}
              <div className="bg-gradient-to-r from-pink-500 via-rose-400 to-pink-400 text-white px-6 py-3.5 sm:px-8 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs font-medium uppercase tracking-wider backdrop-blur-xs">
                    Featured AI Vision Project
                  </span>
                  <span className="text-xs font-medium text-pink-50 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    Dec 2025 – Feb 2026
                  </span>
                </div>

                <a
                  href="https://c-tone-pro-562617068063.asia-southeast1.run.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#831843] text-xs font-bold shadow-xs hover:bg-pink-50 transition-colors"
                >
                  <span>Open C-Tone Pro on Cloud Run</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="p-6 sm:p-10 space-y-8">
                {/* Title & Core Overview */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 space-y-3">
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2d1120]">
                      C-Tone Pro – AI-Based Personalized Beauty Intelligence System
                    </h3>
                    <p className="text-base text-[#52293e] leading-relaxed">
                      Engineered a full-stack AI application (React, FastAPI, MongoDB) delivering personalised makeup, fashion, accessory, and styling recommendations powered by OpenCV & NumPy skin-tone analysis.
                    </p>
                  </div>

                  <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
                    {["React.js", "FastAPI", "Python", "MongoDB", "OpenCV", "NumPy"].map((tech) => (
                      <span key={tech} className="px-3 py-1 rounded-lg bg-pink-100/70 border border-pink-200/80 text-xs font-semibold text-[#831843]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features Checklist */}
                <div className="space-y-4">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[#612844] flex items-center gap-2">
                    <Layers className="w-4 h-4 text-pink-600" />
                    <span>System Architecture & Key Features</span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      "Skin tone detection across 25+ diverse tones and warm/cool/neutral undertones via OpenCV & NumPy",
                      "Personalised recommendations: Foundation shades, lipstick palettes, dress colors, hair & accessories",
                      "Self-Confidence Score engine with an interactive assessment module",
                      "Integrated beauty-service booking system and responsive full-stack FastAPI + MongoDB backend"
                    ].map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/70 border border-pink-100/80">
                        <div className="w-4 h-4 rounded-full bg-pink-100 text-pink-700 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="text-xs sm:text-[13px] text-[#412130] font-medium leading-snug">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* INTERACTIVE MINI-SHOWCASE: Live Color Swatch Intelligence */}
                <div className="p-6 rounded-2xl bg-gradient-to-br from-pink-50/90 via-rose-50/50 to-white border border-pink-200/90 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Palette className="w-4 h-4 text-pink-600" />
                      <span className="text-xs font-bold uppercase tracking-wider text-[#6e294b]">
                        Interactive C-Tone Pro Algorithm Preview
                      </span>
                    </div>
                    <span className="text-[11px] text-[#703b54] italic">
                      Click a sample skin tone below to inspect personalised recommendations:
                    </span>
                  </div>

                  {/* Swatch Selector */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {sampleSkinTones.map((tone) => (
                      <motion.button
                        key={tone.id}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedTone(tone)}
                        className={`p-3 rounded-xl border text-left flex items-center gap-3 transition-all ${
                          selectedTone.id === tone.id
                            ? 'bg-white border-pink-500 shadow-md ring-2 ring-pink-300/60'
                            : 'bg-white/60 border-pink-200/60 hover:bg-white'
                        }`}
                      >
                        <div
                          className="w-8 h-8 rounded-full border-2 border-white shadow-xs shrink-0"
                          style={{ backgroundColor: tone.hex }}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#2d1120] truncate">{tone.name}</p>
                          <p className="text-[10px] text-pink-700 font-medium">{tone.undertone}</p>
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  {/* Active Tone Recommendation Display */}
                  <motion.div
                    key={selectedTone.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="p-4 rounded-xl bg-white/90 border border-pink-200/70 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-4"
                  >
                    <div>
                      <span className="text-[11px] font-medium text-[#793a58] block mb-1">
                        Matched Foundation Shade
                      </span>
                      <p className="text-xs font-bold text-[#2d1120] flex items-center gap-1.5">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedTone.hex }} />
                        {selectedTone.foundation}
                      </p>
                      <span className="text-[10px] text-emerald-700 font-medium mt-1 inline-block">
                        ✓ {selectedTone.confidenceBoost}
                      </span>
                    </div>

                    <div>
                      <span className="text-[11px] font-medium text-[#793a58] block mb-1">
                        Curated Lipstick Harmonies
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {selectedTone.lipstick.map((lip, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-rose-100/70 text-rose-800 font-medium">
                            {lip}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-medium text-[#793a58] block mb-1">
                        Optimal Wardrobe Colors
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {selectedTone.dressPalette.map((dress, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-pink-100/70 text-pink-800 font-medium">
                            {dress}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Bottom Actions Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-pink-100">
                  <div className="flex items-center gap-2 text-xs text-[#703450]">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Live deployment active on Google Cloud Run</span>
                  </div>

                  <a
                    href="https://c-tone-pro-562617068063.asia-southeast1.run.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-pink-600 hover:bg-pink-700 text-white text-xs font-semibold shadow-xs transition-colors"
                  >
                    <span>Visit Live Application</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

              </div>
            </motion.div>
          )}

        </div>

        {/* ============================================================ */}
        {/* WORK EXPERIENCE SUBSECTION */}
        {/* ============================================================ */}
        <div id="experience" className="mt-20 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-2xl mx-auto space-y-2"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100/70 border border-pink-200 text-xs font-semibold text-[#831843]">
              <Briefcase className="w-3.5 h-3.5 text-pink-600" />
              <span>Industrial & Teaching Roles</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#2d1120]">
              Professional Experience
            </h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERIENCE_DATA.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 sm:p-8 rounded-3xl glass-panel glass-panel-hover border border-pink-200/90 shadow-md flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-pink-100 text-pink-800 border border-pink-200 text-xs font-semibold">
                      {exp.badge}
                    </span>
                    <span className="text-xs font-medium text-[#703b54] flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-pink-600" />
                      {exp.period}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-serif text-xl font-bold text-[#2d1120]">
                      {exp.role}
                    </h4>
                    <p className="text-sm font-medium text-pink-800 flex items-center gap-1.5 mt-0.5">
                      <span>{exp.organization}</span>
                      <span className="text-pink-400">•</span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#6e3952]">
                        <MapPin className="w-3 h-3 text-pink-500" />
                        {exp.location}
                      </span>
                    </p>
                  </div>

                  <ul className="space-y-2 pt-2">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#442131] leading-relaxed">
                        <Check className="w-3.5 h-3.5 text-pink-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-pink-100 flex flex-wrap gap-1.5">
                  {exp.skillsApplied.map((skill) => (
                    <span key={skill} className="px-2.5 py-0.5 rounded-md bg-white border border-pink-200/80 text-[11px] font-medium text-[#592b41]">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

