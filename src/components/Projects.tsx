"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const Github = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

export default function Projects() {
  const PROJECTS = [
    {
      id: 1,
      title: "AI-Powered Project Risk Management System",
      tech: "CrewAI · Scikit-learn · HuggingFace · ChromaDB · Streamlit",
      description: [
        "Built a multi-agent risk monitoring system using CrewAI.",
        "Integrated internal telemetry with external market signals.",
        "Implemented real-time risk scoring using Scikit-learn.",
        "Performed sentiment analysis on financial news using HuggingFace.",
        "Used ChromaDB for semantic search and Streamlit for interactive dashboard.",
        "Developed FastAPI-based AI assistant for insights."
      ],
      color: "from-amber-500/20 to-transparent",
      borderColor: "hover:border-amber-500/50",
      accent: "text-amber-500"
    },
    {
      id: 2,
      title: "Research Paper Readability Classifier",
      tech: "Python · BERT · SVM · NLP",
      description: [
        "Built ML model to classify research papers into difficulty levels.",
        "Used BERT embeddings for advanced text representation.",
        "Applied SVM classifier for robust prediction.",
        "Improved accuracy via extensive preprocessing and hyperparameter tuning."
      ],
      color: "from-blue-500/20 to-transparent",
      borderColor: "hover:border-blue-500/50",
      accent: "text-blue-500"
    }
  ];

  return (
    <section id="projects" className="bg-zinc-950 py-32 px-8 relative border-t border-zinc-900 border-opacity-50">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 md:mb-28 flex flex-col items-center text-center"
        >
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter text-white mb-8">
            Key Projects
          </h2>
          <div className="h-[3px] w-32 bg-gradient-to-r from-amber-500 to-blue-500"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`group relative flex flex-col rounded-[2.5rem] bg-zinc-900/40 backdrop-blur-xl border border-zinc-800/80 overflow-hidden transition-all duration-700 ${project.borderColor}`}
            >
              {/* Subtle background gradient glow */}
              <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}></div>
              
              <div className="p-12 flex-1 z-10 flex flex-col">
                <p className="text-zinc-400 font-mono text-sm md:text-base mb-5 tracking-widest uppercase">{project.tech}</p>
                <h3 className="text-4xl font-semibold text-white tracking-tight mb-8 leading-snug">{project.title}</h3>
                
                <ul className="flex-1 space-y-4 mb-10 text-lg">
                  {project.description.map((point, idx) => (
                    <li key={idx} className="flex items-start text-zinc-300">
                      <span className={`${project.accent} mr-4 mt-1 font-bold`}>▹</span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex gap-5">
                  <button className="p-4 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white transition-colors cursor-pointer">
                    <Github className="w-6 h-6" />
                  </button>
                  <button className="p-4 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white transition-colors cursor-pointer">
                    <ExternalLink className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
