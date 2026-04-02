"use client";

import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

export default function Publications() {
  return (
    <section id="publications" className="bg-black py-32 px-8 relative border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 md:mb-28 flex flex-col items-center text-center"
        >
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-8">
            Publications
          </h2>
          <div className="h-[3px] w-32 bg-amber-500"></div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group relative bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-10 md:p-14 rounded-[2.5rem] hover:border-amber-500/30 transition-colors duration-500"
        >
          <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none">
            <BookOpen className="w-40 h-40 text-amber-500" />
          </div>

          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl font-semibold text-white mb-6 leading-snug max-w-4xl">
              A Review: How to Employ Generative AI to Build Informative Recommendation Systems
            </h3>
            <p className="text-amber-400 text-xl font-medium mb-10">
              International Conference on Interdisciplinary Research in Technology & Management (IRTM)
            </p>

            <h4 className="text-2xl font-medium text-white mb-6">Areas Reviewed:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "Content-based filtering",
                "Collaborative filtering",
                "Hybrid recommendation systems",
                "Generative AI approaches"
              ].map((area, idx) => (
                <div key={idx} className="flex items-center text-zinc-300 bg-black/40 p-5 rounded-2xl border border-zinc-800/80 text-lg">
                  <div className="w-3 h-3 rounded-full bg-amber-500 mr-5"></div>
                  {area}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
