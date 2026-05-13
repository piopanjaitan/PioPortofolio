import { motion } from "motion/react";

export function Hero() {
  return (
    <section className="px-12 pt-20 pb-12 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <p className="text-[10px] uppercase tracking-[0.4em] text-indigo-400 font-bold mb-6">
          Portfolio Exhibit 2024
        </p>
        <h2 className="text-6xl md:text-8xl font-light tracking-tighter text-white leading-[0.85] mb-8">
          Crafting <span className="italic font-serif text-indigo-300">Atmosphere</span> <br/>
          through <span className="gradient-text font-medium">Intelligence.</span>
        </h2>
        
        <div className="flex items-center gap-6 text-slate-500 font-mono text-[10px] uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
            Computer Vision
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-purple-500" />
            Deep Learning
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-pink-500" />
            SOTA Architecture
          </div>
        </div>
      </motion.div>

      {/* Hero Orbs */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[10%] w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
}
