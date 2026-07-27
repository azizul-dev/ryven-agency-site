"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#121212] text-white flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
        className="absolute w-[400px] h-[400px] bg-white rounded-full blur-[120px] pointer-events-none"
      />

      <div className="relative z-10 text-center max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-neutral-800 bg-[#181818]/80 mb-6"
        >
          <span className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
          <span className="text-xs uppercase tracking-[0.2em] text-gray-400 font-medium">
            ERROR 404
          </span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-8xl md:text-9xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-700 mb-2"
        >
          404
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl md:text-3xl font-bold uppercase tracking-wide mb-4"
        >
          PAGE NOT <span className="text-gray-500">FOUND</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-gray-400 text-sm leading-relaxed mb-8"
        >
          Oops! The page you are looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-3 bg-[#1e1e1e] hover:bg-white hover:text-black text-white text-xs tracking-wider uppercase font-semibold py-4 px-8 rounded-full transition-all duration-300 border border-neutral-800 group shadow-xl"
          >
            <span className="text-sm transition-transform duration-300 group-hover:-translate-x-1">
              &larr;
            </span>
            <span>BACK TO HOMEPAGE</span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}