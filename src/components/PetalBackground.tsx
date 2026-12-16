import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Sparkles, EyeOff } from 'lucide-react';

export const PetalBackground: React.FC = () => {
  const [enabled, setEnabled] = useState(true);
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const orbitalY = useTransform(scrollYProgress, [0, 1], [0, 70]);

  const petals = [
    { id: 1, top: '9%', left: '8%', size: 15, delay: 0, duration: 11, dx: 24, dy: -28 },
    { id: 2, top: '18%', left: '86%', size: 19, delay: 1.2, duration: 14, dx: -28, dy: 24 },
    { id: 3, top: '36%', left: '5%', size: 13, delay: 2.4, duration: 12, dx: 20, dy: 22 },
    { id: 4, top: '52%', left: '91%', size: 17, delay: 0.8, duration: 15, dx: -22, dy: -26 },
    { id: 5, top: '69%', left: '14%', size: 14, delay: 1.8, duration: 13, dx: 26, dy: -18 },
    { id: 6, top: '84%', left: '82%', size: 18, delay: 3.1, duration: 16, dx: -24, dy: -22 },
    { id: 7, top: '14%', left: '50%', size: 11, delay: 1.5, duration: 10, dx: 16, dy: 20 },
    { id: 8, top: '60%', left: '46%', size: 13, delay: 2.9, duration: 14, dx: -18, dy: 22 },
  ];

  const sparkles = [
    { id: 's1', top: '22%', left: '28%', delay: 0.3, duration: 4.5 },
    { id: 's2', top: '42%', left: '74%', delay: 1.1, duration: 5.2 },
    { id: 's3', top: '76%', left: '34%', delay: 2.0, duration: 4.8 },
    { id: 's4', top: '30%', left: '92%', delay: 0.9, duration: 5.6 },
    { id: 's5', top: '88%', left: '62%', delay: 1.7, duration: 4.4 },
  ];

  return (
    <>
      {/* Fixed Architectural UI/UX Mesh, Orbital Constellations, Silk Waves & Floating Petals */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        {/* Subtle Architectural UI/UX Hairline Grid Masked Softly at Edges */}
        <div
          className="absolute inset-0 bg-uiux-mesh opacity-70"
          style={{
            maskImage: 'radial-gradient(ellipse 85% 75% at 50% 38%, rgba(0,0,0,0.9) 25%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 38%, rgba(0,0,0,0.9) 25%, transparent 100%)',
          }}
        />

        {/* Luminous Soft Blush & Rose Aura Orbs */}
        <motion.div
          animate={
            enabled
              ? {
                  x: [0, 38, -20, 0],
                  y: [0, 26, -14, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
              : { x: 0, y: 0, scale: 1 }
          }
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-36 -left-32 w-[32rem] h-[32rem] rounded-full bg-gradient-to-br from-[#fbcfe8]/70 via-[#fce7f3]/65 to-transparent blur-3xl"
        />
        <motion.div
          animate={
            enabled
              ? {
                  x: [0, -32, 22, 0],
                  y: [0, -24, 18, 0],
                  scale: [1, 0.95, 1.07, 1],
                }
              : { x: 0, y: 0, scale: 1 }
          }
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 -right-36 w-[34rem] h-[34rem] rounded-full bg-gradient-to-bl from-[#ffe4e6]/75 via-[#fbcfe8]/45 to-transparent blur-3xl"
        />
        <motion.div
          animate={
            enabled
              ? {
                  x: [0, 26, -24, 0],
                  y: [0, -20, 14, 0],
                }
              : { x: 0, y: 0 }
          }
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-4 left-1/4 w-[28rem] h-[28rem] rounded-full bg-[#fdf2f8]/90 blur-3xl"
        />

        {/* Unique Orbital UI/UX Constellation Ring System (Top-Right & Bottom-Left) */}
        <motion.div
          style={{ y: orbitalY }}
          className="absolute -top-28 -right-28 w-[34rem] h-[34rem] opacity-55"
        >
          <svg viewBox="0 0 400 400" className="w-full h-full" fill="none">
            <g className={enabled ? 'animate-slow-orbit' : ''}>
              <circle cx="200" cy="200" r="175" stroke="#f472b6" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="4 8" />
              <circle cx="200" cy="200" r="138" stroke="#ec4899" strokeOpacity="0.22" strokeWidth="1" />
              <circle cx="375" cy="200" r="4" fill="#ec4899" fillOpacity="0.65" />
              <circle cx="95" cy="96" r="3" fill="#fb7185" fillOpacity="0.7" />
            </g>
            <g className={enabled ? 'animate-slow-orbit-reverse' : ''}>
              <circle cx="200" cy="200" r="102" stroke="#d946ef" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="2 6" />
              <circle cx="200" cy="98" r="3.5" fill="#d946ef" fillOpacity="0.6" />
            </g>
          </svg>
        </motion.div>

        <motion.div
          style={{ y: parallaxY }}
          className="hidden md:block absolute -bottom-36 -left-32 w-[30rem] h-[30rem] opacity-45"
        >
          <svg viewBox="0 0 400 400" className="w-full h-full" fill="none">
            <g className={enabled ? 'animate-slow-orbit-reverse' : ''}>
              <circle cx="200" cy="200" r="170" stroke="#f472b6" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="5 9" />
              <circle cx="200" cy="200" r="122" stroke="#fda4af" strokeOpacity="0.32" strokeWidth="1" />
              <circle cx="322" cy="200" r="4" fill="#f43f5e" fillOpacity="0.55" />
            </g>
          </svg>
        </motion.div>

        {/* Delicate Multi-Harmonic Flowing Silk Wave Ribbons */}
        <motion.svg
          style={{ y: parallaxY }}
          className={`absolute -inset-y-12 inset-x-0 w-full h-[115%] opacity-55 ${enabled ? 'animate-gentle-wave' : ''}`}
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-80 190 C 240 95, 520 330, 860 195 C 1140 85, 1320 250, 1520 155"
            stroke="url(#ribbonGrad1)"
            strokeWidth="1.8"
            className={enabled ? 'animate-flow-dash' : ''}
          />
          <path
            d="M-60 220 C 280 130, 560 355, 890 225 C 1160 120, 1340 275, 1520 185"
            stroke="url(#ribbonGrad2)"
            strokeWidth="1.1"
          />
          <path
            d="M-40 520 C 310 620, 620 410, 960 540 C 1200 630, 1360 480, 1500 560"
            stroke="url(#ribbonGrad2)"
            strokeWidth="1.6"
            className={enabled ? 'animate-flow-dash' : ''}
          />
          <path
            d="M-60 760 C 280 680, 640 840, 1020 720 C 1260 645, 1380 760, 1520 710"
            stroke="url(#ribbonGrad1)"
            strokeWidth="1.3"
          />
          <defs>
            <linearGradient id="ribbonGrad1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fbcfe8" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#f472b6" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#fda4af" stopOpacity="0.15" />
            </linearGradient>
            <linearGradient id="ribbonGrad2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fda4af" stopOpacity="0.12" />
              <stop offset="50%" stopColor="#ec4899" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#d946ef" stopOpacity="0.14" />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Luminous Shimmering Constellation Nodes */}
        {enabled &&
          sparkles.map((sp) => (
            <motion.div
              key={sp.id}
              animate={{
                opacity: [0.2, 0.9, 0.2],
                scale: [0.8, 1.35, 0.8],
              }}
              transition={{
                duration: sp.duration,
                delay: sp.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute w-2 h-2 rounded-full bg-pink-400/70"
              style={{
                top: sp.top,
                left: sp.left,
                boxShadow: '0 0 12px 3px rgba(244, 114, 182, 0.45)',
              }}
            />
          ))}

        {/* Floating Petal Particles */}
        {enabled &&
          petals.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0.4, x: 0, y: 0, rotate: 0 }}
              animate={{
                opacity: [0.35, 0.85, 0.35],
                x: [0, p.dx, -p.dx * 0.5, 0],
                y: [0, p.dy, -p.dy * 0.4, 0],
                rotate: [0, 45, -30, 0],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-gradient-to-br from-rose-300/55 via-pink-200/45 to-pink-100/20 backdrop-blur-xs"
              style={{
                top: p.top,
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size * 1.25}px`,
                borderRadius: '60% 40% 60% 40%',
                boxShadow: '0 0 14px rgba(244, 114, 182, 0.28)',
              }}
            />
          ))}
      </div>

      {/* Atmosphere Motion Toggle */}
      <div className="fixed bottom-6 right-6 z-40 print:hidden">
        <button
          id="particle-toggle-btn"
          onClick={() => setEnabled(!enabled)}
          className="px-3.5 py-2 rounded-full glass-panel highlight-frame text-xs text-[#831843] flex items-center gap-1.5 shadow-md hover:shadow-lg transition-all duration-300 hover:border-pink-300 cursor-pointer"
          title={enabled ? 'Pause floating ambient aura' : 'Enable floating ambient aura'}
        >
          {enabled ? <Sparkles className="w-3.5 h-3.5 text-pink-500" /> : <EyeOff className="w-3.5 h-3.5 text-gray-400" />}
          <span className="font-semibold">{enabled ? 'Aura Active' : 'Aura Paused'}</span>
        </button>
      </div>
    </>
  );
};
