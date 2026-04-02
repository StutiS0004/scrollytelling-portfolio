"use client";

import { motion } from "framer-motion";

const SKILL_CATEGORIES = [
  {
    title: "Programming",
    skills: ["Java", "Python"]
  },
  {
    title: "Core CS",
    skills: ["Data Structures", "Algorithms", "DBMS", "Operating Systems"]
  },
  {
    title: "Machine Learning",
    skills: ["Scikit-learn", "BERT", "Natural Language Processing (NLP)"]
  },
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "Bootstrap", "JavaScript", "React/Next.js"]
  },
  {
    title: "Databases",
    skills: ["MongoDB", "SQL (via DBMS)"]
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Tableau", "Streamlit", "FastAPI"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="bg-black py-32 px-8 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 md:mb-28 flex flex-col items-center text-center"
        >
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-8">
            Technical Arsenal
          </h2>
          <div className="h-[3px] w-32 bg-blue-500"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-zinc-900/30 border border-zinc-800 rounded-[2rem] p-10 hover:bg-zinc-800/40 transition-colors"
            >
              <h3 className="text-2xl font-semibold text-white mb-8 flex items-center gap-4">
                <span className="w-3 h-3 rounded-full bg-blue-500 block"></span>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    className="px-5 py-3 bg-zinc-950 border border-zinc-800 text-zinc-300 rounded-xl text-base hover:border-blue-500/50 hover:text-blue-400 transition-colors cursor-default tracking-wide"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
