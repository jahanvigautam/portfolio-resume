"use client"

import { motion } from "framer-motion"

export default function TechStack() {

  const stack = [
    "SQL",
    "Python",
    "Tableau",
    "Power BI",
    "Excel",
    "JIRA",
    "ETL",
    "Power Query"
  ]

  return (

    <section id="skills" className="max-w-6xl mx-auto px-6 py-28">

      {/* Title */}

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-20"
      >
        Tech Stack
      </motion.h2>


      {/* Grid */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

        {stack.map((tool) => (

          <motion.div
            key={tool}
            whileHover={{ scale: 1.08 }}
            className="relative p-8 text-center rounded-xl border border-white/10 backdrop-blur transition hover:border-indigo-400 hover:shadow-lg hover:shadow-indigo-500/20"
          >

            {/* Glow Effect */}

            <div className="absolute inset-0 bg-linear-to-r from-blue-500/0 to-purple-500/0 hover:from-blue-500/10 hover:to-purple-500/10 rounded-xl transition"/>

            <h3 className="relative text-lg font-semibold">
              {tool}
            </h3>

          </motion.div>

        ))}

      </div>

    </section>

  )

}