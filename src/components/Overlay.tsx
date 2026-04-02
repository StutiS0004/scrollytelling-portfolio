"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  // Master fade out for the entire wrapper near the end of the scroll container
  const masterOpacity = useTransform(scrollYProgress, [0.85, 0.95], [1, 0]);

  // Scroll mapping for sequentially fading in Hero content
  const opacity1 = useTransform(scrollYProgress, [0, 0.15], [0, 1]);
  const y1 = useTransform(scrollYProgress, [0, 0.15], ["30px", "0px"]);

  const opacity2 = useTransform(scrollYProgress, [0.15, 0.30], [0, 1]);
  const y2 = useTransform(scrollYProgress, [0.15, 0.30], ["30px", "0px"]);

  const opacity3 = useTransform(scrollYProgress, [0.30, 0.45], [0, 1]);
  const y3 = useTransform(scrollYProgress, [0.30, 0.45], ["30px", "0px"]);

  const opacity4 = useTransform(scrollYProgress, [0.45, 0.60], [0, 1]);
  const y4 = useTransform(scrollYProgress, [0.45, 0.60], ["30px", "0px"]);

  return (
    <motion.div 
      style={{ opacity: masterOpacity }} 
      className="absolute inset-0 z-10 w-full h-full overflow-hidden pointer-events-none"
    >
      <div className="absolute inset-0 flex items-center justify-center p-8 mt-12 md:mt-24 pointer-events-auto">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-6 text-center w-full">
          
          <motion.div style={{ opacity: opacity1, y: y1 }}>
            <h2 className="text-amber-400 font-mono text-base md:text-lg tracking-widest uppercase mb-4 drop-shadow-md">
              Hello, I am
            </h2>
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter text-white mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
              Stuti Samanta
            </h1>
          </motion.div>

          <motion.div style={{ opacity: opacity2, y: y2 }}>
            <h3 className="text-2xl md:text-4xl text-zinc-200 font-light max-w-3xl leading-relaxed drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
              B.Tech Computer Science (AI) Student <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-blue-400 font-medium tracking-tight">Aspiring Software Engineer & ML Enthusiast</span>
            </h3>
          </motion.div>
          
          <motion.div style={{ opacity: opacity3, y: y3 }}>
            <p className="text-xl md:text-2xl text-zinc-100 leading-relaxed max-w-3xl mt-4 drop-shadow-lg font-medium">
              Pre-final year B.Tech Computer Science (AI) student with strong foundations in machine learning, data analysis, and software development. Passionate about building intelligent systems and solving real-world problems using data.
            </p>
          </motion.div>

          <motion.div style={{ opacity: opacity4, y: y4 }} className="flex flex-wrap items-center justify-center gap-6 mt-8">
            <a 
              href="#projects" 
              className="flex items-center gap-3 px-10 py-5 text-lg bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-full transition-all group shadow-xl"
            >
              View Projects
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="flex items-center gap-3 px-10 py-5 text-lg bg-zinc-900/80 backdrop-blur-md border border-zinc-700 hover:border-zinc-500 text-white font-medium rounded-full transition-colors shadow-xl"
            >
              <Mail className="w-6 h-6" />
              Contact Me
            </a>
          </motion.div>

        </div>
      </div>
    </motion.div>
  );
}
