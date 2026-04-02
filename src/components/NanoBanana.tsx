"use client";

import { motion } from "framer-motion";

export function NanoBanana() {
  return (
    <motion.div 
      animate={{ y: [0, -10, 0] }}
      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      className="fixed bottom-8 right-8 z-50 flex items-center justify-center gap-3 px-5 py-2.5 bg-zinc-900/60 backdrop-blur-xl border border-yellow-500/30 rounded-full shadow-[0_0_20px_-5px_rgba(234,179,8,0.3)] hover:shadow-[0_0_30px_-5px_rgba(234,179,8,0.5)] transition-all cursor-pointer group"
    >
      <motion.span 
        whileHover={{ rotate: 15, scale: 1.2 }}
        className="text-2xl drop-shadow-lg"
      >
        🍌
      </motion.span>
      <span className="text-xs font-mono text-zinc-300 group-hover:text-white transition-colors uppercase tracking-widest font-semibold">
        Nano <span className="text-yellow-400">Banana</span>
      </span>
    </motion.div>
  );
}
