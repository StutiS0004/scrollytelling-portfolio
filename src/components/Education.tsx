"use client";

import { motion } from "framer-motion";

const EDUCATION_DATA = [
  {
    title: "B.Tech – Computer Science and Engineering (AI)",
    institution: "Institute of Engineering & Management, Kolkata",
    period: "2023 – Present",
    score: "CGPA: 9.16/10",
  },
  {
    title: "Class XII – Higher Secondary Education",
    institution: "St. Augustine’s Day School",
    period: "2023",
    score: "Score: 94%",
  },
  {
    title: "Class X – Secondary Education",
    institution: "St. Augustine’s Day School",
    period: "2021",
    score: "Score: 95.2%",
  }
];

export default function Education() {
  return (
    <section id="education" className="bg-zinc-950 py-32 px-8 relative border-t border-zinc-900 border-opacity-50">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 md:mb-28"
        >
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-8">
            Education
          </h2>
          <div className="h-[3px] w-32 bg-amber-500"></div>
        </motion.div>

        <div className="relative border-l-2 border-zinc-800 pl-10 ml-4 md:ml-8 space-y-16">
          {EDUCATION_DATA.map((edu, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[51px] top-2 w-6 h-6 rounded-full bg-zinc-950 border-4 border-amber-500 group-hover:bg-amber-500 transition-colors duration-300 shadow-[0_0_20px_rgba(245,158,11,0.5)]"></div>
              
              <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-[2rem] p-10 backdrop-blur-sm group-hover:border-zinc-700 transition-colors">
                <span className="text-amber-400 font-mono text-base tracking-wider block mb-3">{edu.period}</span>
                <h3 className="text-3xl font-semibold text-white mb-3">{edu.title}</h3>
                <p className="text-zinc-400 text-xl mb-6">{edu.institution}</p>
                <div className="inline-block px-5 py-3 text-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 rounded-xl font-medium">
                  {edu.score}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
