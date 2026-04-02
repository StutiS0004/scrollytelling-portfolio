"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-black pt-24 px-8 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10 w-full">
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-8"
        >
          <div>
            <h2 className="text-amber-400 font-mono text-base md:text-lg tracking-widest uppercase mb-4">
              Hello, I am
            </h2>
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter text-white mb-6">
              Stuti Samanta
            </h1>
            <h3 className="text-2xl md:text-4xl text-zinc-300 font-light max-w-2xl leading-relaxed">
              B.Tech Computer Science (AI) Student <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-blue-400 font-medium">Aspiring Software Engineer & ML Enthusiast</span>
            </h3>
          </div>
          
          <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed max-w-2xl mt-4">
            Pre-final year B.Tech Computer Science (AI) student with strong foundations in machine learning, data analysis, and software development. Passionate about building intelligent systems and solving real-world problems using data.
          </p>

          <div className="flex flex-wrap items-center gap-6 mt-8">
            <a 
              href="#projects" 
              className="flex items-center gap-3 px-10 py-5 text-lg bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-full transition-all group"
            >
              View Projects
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact" 
              className="flex items-center gap-3 px-10 py-5 text-lg bg-transparent border-2 border-zinc-700 hover:border-zinc-500 text-white font-medium rounded-full transition-colors"
            >
              <Mail className="w-6 h-6" />
              Contact Me
            </a>
          </div>
        </motion.div>

        {/* Professional Image Space */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-80 h-[450px] md:w-[450px] md:h-[600px] rounded-[2rem] overflow-hidden p-1 bg-gradient-to-br from-amber-500 to-blue-500">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-10 hidden" />
            <div className="w-full h-full bg-zinc-900 rounded-[1.9rem] flex items-center justify-center overflow-hidden relative">
              {/* Optional dynamic gradient inside to mimic an image if actual portrait is missing */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10"></div>
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop')] bg-cover bg-center opacity-50 grayscale hover:grayscale-0 transition-all duration-700"></div>
              <p className="text-zinc-600 font-mono text-base z-20 text-center px-4">
                [ Space for Professional Portrait ]
              </p>
            </div>
            
            {/* Corner aesthetic details */}
            <div className="absolute -top-4 -right-4 w-32 h-32 border-t-4 border-r-4 border-amber-500 rounded-tr-3xl z-0"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-b-4 border-l-4 border-blue-500 rounded-bl-3xl z-0"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
