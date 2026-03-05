"use client"

import { motion } from "framer-motion"

export default function Hero() {

  return (

    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 overflow-hidden">

      {/* Glow background */}

      <div className="absolute w-125 h-125 bg-indigo-500/20 blur-[120px] rounded-full -top-30 -left-30"></div>

      <div className="absolute w-100 h-100 bg-purple-500/20 blur-[120px] rounded-full -bottom-30 -right-30"></div>


      {/* Content */}

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-bold mb-6 bg-linear-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent"
      >
        Jahanvi Gautam
      </motion.h1>


      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-lg md:text-2xl text-gray-300 mb-10 max-w-2xl"
      >
        Turning complex systems and data into actionable
        insights that improve products and business decisions.
      </motion.p>


      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex flex-wrap justify-center gap-4"
      >

        <a
          href="/jahanvi-gautam-resume.pdf"
          download
          className="px-7 py-3 rounded-xl bg-linear-to-r from-indigo-500 to-purple-600 hover:scale-105 transition shadow-lg"
        >
          Download Resume
        </a>

        <a
          href="#projects"
          className="px-7 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
        >
          View Work
        </a>

      </motion.div>

    </section>

  )

}