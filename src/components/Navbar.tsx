"use client";

import { motion } from "framer-motion";

const NAV_LINKS = ["Home", "Education", "Skills", "Projects", "Publications", "Contact"];

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-end">
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-base font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
