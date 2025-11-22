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

      {/* --- Footer Area: Test Frame --- */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-5 pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1, ease: "easeOut" }} 
        >
           <div className="relative group cursor-pointer overflow-hidden rounded-xl">
             {/* Subtle Shine Effect */}
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
             
             {/* Content Container */}
             <div className="px-8 py-3 bg-zinc-900/20 border border-white/[0.08] backdrop-blur-md rounded-xl flex items-center gap-3 transition-all duration-500 group-hover:bg-zinc-900/40 group-hover:border-white/[0.15] shadow-[0_0_0_1px_rgba(0,0,0,0.2)]">
               {/* Status Dot */}
               <span className="relative flex h-2 w-2">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
               </span>
               
               {/* Text */}
               <span className="text-[13px] text-zinc-400 font-light tracking-wide group-hover:text-zinc-200 transition-colors">
                 Teste suas refeições
               </span>
             </div>
           </div>
        </motion.div>
      </div>

      {/* --- Cinematic Vignette --- */}
      {/* Darkens edges significantly to focus eye on center */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,rgba(0,0,0,0.4)_60%,#000000_100%)] pointer-events-none z-20" />

    </section>
  );
};

export default Hero;