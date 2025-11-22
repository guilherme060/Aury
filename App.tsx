import React from 'react';
import Hero from './components/Hero';

const App: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-black text-white selection:bg-white/20 selection:text-white">
      <Hero />
      {/* Spacer section to enable scrolling and demonstrate scroll-triggered animations */}
      <div className="h-[100vh] w-full bg-black flex items-center justify-center opacity-20">
        <span className="text-zinc-800 font-mono text-sm">Scroll for animation</span>
      </div>
    </div>
  );
};

export default App;