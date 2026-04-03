"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

// Replaced generic Linkedin import with standard SVG because lucide-react removed brand icons!
const Linkedin = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default function Contact() {
  return (
    <section id="contact" className="bg-zinc-950 py-32 px-8 relative border-t border-zinc-900 border-opacity-50">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 flex flex-col items-center"
        >
          <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-8">
            Get In Touch
          </h2>
          <div className="h-[3px] w-32 bg-blue-500 mb-10"></div>
          <p className="text-zinc-400 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Whether you have a question, an opportunity, or just want to say hi, I&apos;m always open to discussing new projects, creative ideas or finding solutions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10"
        >
          <a href="mailto:stutisamanta04@gmail.com" className="flex flex-col items-center p-10 bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] hover:border-amber-500 hover:bg-amber-500/5 transition-all group">
            <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-black/50">
              <Mail className="w-8 h-8 text-amber-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3">Email</h3>
            <p className="text-zinc-400 text-lg">stutisamanta04@gmail.com</p>
          </a>

          <a href="tel:7980243308" className="flex flex-col items-center p-10 bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] hover:border-blue-500 hover:bg-blue-500/5 transition-all group">
            <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-black/50">
              <Phone className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3">Phone</h3>
            <p className="text-zinc-400 text-lg">7980243308</p>
          </a>

          <div className="flex flex-col items-center p-10 bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] hover:border-amber-500 hover:bg-amber-500/5 transition-all group">
            <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-black/50">
              <MapPin className="w-8 h-8 text-amber-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3">Location</h3>
            <p className="text-zinc-400 text-lg">Kolkata, West Bengal, India</p>
          </div>

          <a href="https://www.linkedin.com/in/stuti-samanta-09401b28a/?skipRedirect=true" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-10 bg-zinc-900/50 border border-zinc-800 rounded-[2.5rem] hover:border-blue-500 hover:bg-blue-500/5 transition-all group">
            <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-black/50">
              <Linkedin className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-3">LinkedIn</h3>
            <p className="text-zinc-400 text-lg">View Profile</p>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
