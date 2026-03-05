"use client"

import CountUp from "react-countup"
import { motion } from "framer-motion"

export default function Impact() {

  const stats = [
    {
      value: 2,
      label: "Years Experience"
    },
    {
      value: 8,
      label: "Tools Used"
    },
    {
      value: 100,
      label: "Issues Investigated"
    },
    {
      value: 3,
      label: "Case Studies"
    }
  ]

  return (

    <section className="max-w-6xl mx-auto px-6 py-28">

      {/* Title */}

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-20"
      >
        Impact
      </motion.h2>


      {/* Stats Grid */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

        {stats.map((stat, index) => (

          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="p-8 border border-white/10 rounded-xl backdrop-blur hover:border-indigo-400 transition"
          >

            <h3 className="text-4xl font-bold text-indigo-400 mb-2">

              <CountUp
                end={stat.value}
                duration={2}
              />

              +

            </h3>

            <p className="text-gray-300 text-sm">
              {stat.label}
            </p>

          </motion.div>

        ))}

      </div>

    </section>

  )

}