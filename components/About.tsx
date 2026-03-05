"use client"

import { motion } from "framer-motion"

export default function About() {

  return (

    <section id="about" className="max-w-5xl mx-auto px-6 py-32 text-center">

      {/* Title */}

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold mb-12"
      >
        About
      </motion.h2>


      {/* Hook Statement */}

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-2xl md:text-3xl font-semibold leading-relaxed text-white mb-10"
      >
        I turn complex systems and messy data into insights that improve
        products, operations, and business decisions.
      </motion.p>


      {/* Role */}

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-lg text-gray-300 mb-10"
      >
        Technical Consultant at Adobe • 2+ years in analytics, system
        investigation, and business intelligence.
      </motion.p>


      {/* Tech Stack Pills */}

      <div className="flex flex-wrap justify-center gap-4 mb-12">

        {["SQL", "Python", "Tableau", "Power BI", "Excel"].map((skill) => (

          <span
            key={skill}
            className="px-5 py-2 border border-white/20 rounded-full text-sm backdrop-blur hover:bg-white/10 transition"
          >
            {skill}
          </span>

        ))}

      </div>


      {/* Scroll Hint */}

      <motion.p
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="text-gray-400 text-sm"
      >
        ↓ Scroll to explore my work
      </motion.p>

    </section>

  )

}