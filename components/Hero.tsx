import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import OrbitingImages from './OrbitingImages';

const Hero: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  
  const { scrollY } = useScroll();

  // Scroll Parallax
  const titleY = useTransform(scrollY, [0, 300], [0, -120]);
  const titleOpacity = useTransform(scrollY, [0, 250], [1, 0]);
  const contentY = useTransform(scrollY, [0, 300], [0, -60]);
  const contentOpacity = useTransform(scrollY, [0, 150], [1, 0]);

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-[#000000] text-white perspective-1000">
      
      {/* --- Atmospheric Lighting --- */}
      {/* Central Nebula - Ultra subtle, barely visible behind title */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-white/[0.02] rounded-full blur-[150px] pointer-events-none z-0 mix-blend-screen" />
      
      {/* Deep Space Gradient - Adds richness to the black */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-0 pointer-events-none" />

      {/* --- The Orbital System --- */}
      <OrbitingImages radius={750} />

      {/* --- Main Content Layer --- */}
      <div className="relative z-30 flex flex-col items-center text-center w-full max-w-[90vw] pointer-events-none">
        
        {/* TITLE: AURY */}
        <motion.div style={{ y: titleY, opacity: titleOpacity }}>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 2.0, ease: [0.2, 0.8, 0.2, 1] }}
            className="text-[130px] sm:text-[180px] md:text-[260px] font-bold leading-none tracking-tighter text-white select-none drop-shadow-2xl"
            style={{
              letterSpacing: '-0.07em',
              // Subtle, diffuse glow around the letters
              textShadow: '0 0 60px rgba(255,255,255,0.12)',
            }}
          >
            AURY
          </motion.h1>
        </motion.div>

        {/* ACTION ROW */}
        <motion.div 
          style={{ y: contentY, opacity: contentOpacity }}
          className="flex flex-col md:flex-row items-center justify-center gap-8 mt-12 pointer-events-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
            className="flex flex-col md:flex-row items-center gap-6 md:gap-10"
          >
            {/* Subtitle - Sharpened for premium legibility */}
            <p className="text-base text-zinc-300/90 font-light tracking-wide antialiased drop-shadow-sm">
              Seu novo universo de refeições inteligentes.
            </p>

            {/* Premium Glass Button */}
            <button className="group relative pl-6 pr-2 py-2 rounded-full flex items-center gap-4 transition-all duration-500">
              
              {/* Frosted Glass Background Layer */}
              <div className="absolute inset-0 rounded-full bg-zinc-500/[0.03] backdrop-blur-[4px] border border-white/[0.08] group-hover:border-white/[0.15] transition-colors duration-500" />
              
              {/* Button Content */}
              <span className="relative text-[13px] font-medium text-zinc-100 tracking-wider group-hover:text-white transition-colors">
                Entrar no Aury
              </span>
              
              {/* Icon Circle */}
              <div className="relative w-8 h-8 rounded-full bg-white text-black flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]">
                <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:-rotate-45" strokeWidth={2} />
              </div>

              {/* Outer Glow on Hover */}
              <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 shadow-[0_0_30px_-5px_rgba(255,255,255,0.15)]" />
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* --- Theme Toggle (Bottom) --- */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-40 pointer-events-auto">
        <div className="flex items-center p-[2px] bg-zinc-900/40 border border-white/[0.06] rounded-full backdrop-blur-md">
          <button 
            onClick={() => setTheme('dark')}
            className={`relative px-5 py-2 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold transition-all duration-500 ${
              theme === 'dark' ? 'text-black' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {theme === 'dark' && (
              <motion.div 
                layoutId="theme-toggle"
                className="absolute inset-0 bg-zinc-200 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.15)]"
                transition={{ type: "spring", bounce: 0, duration: 0.5 }}
              />
            )}
            <span className="relative z-10">Dark</span>
          </button>
          
          <button 
            onClick={() => setTheme('light')}
            className={`relative px-5 py-2 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold transition-all duration-500 ${
              theme === 'light' ? 'text-black' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {theme === 'light' && (
              <motion.div 
                layoutId="theme-toggle"
                className="absolute inset-0 bg-zinc-200 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.15)]"
                transition={{ type: "spring", bounce: 0, duration: 0.5 }}
              />
            )}
            <span className="relative z-10">Light</span>
          </button>
        </div>
      </div>

      {/* --- Cinematic Vignette --- */}
      {/* Darkens edges significantly to focus eye on center */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,rgba(0,0,0,0.4)_60%,#000000_100%)] pointer-events-none z-20" />

    </section>
  );
};

export default Hero;