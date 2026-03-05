"use client"

import { motion } from "framer-motion"

export default function Experience() {

  const experiences = [

    {
      year: "2024 – Present",
      role: "Technical Consultant",
      company: "Adobe",
      points: [
        "Investigate complex platform issues by analyzing system behavior and operational data.",
        "Use SQL queries and log analysis to validate customer-reported data patterns.",
        "Build internal dashboards to monitor incident trends, SLAs, and system performance.",
        "Collaborate with engineering teams to identify root causes and recommend improvements."
      ]
    },

    {
      year: "2023 – 2024",
      role: "Forex Associate",
      company: "Leverage Edu",
      points: [
        "Analyzed customer funnel data to identify engagement and conversion patterns.",
        "Used Excel and SQL to support sales decision-making and reporting.",
        "Identified behavioral trends that helped improve outreach strategies.",
        "Monitored operational data to maintain accurate forecasting metrics."
      ]
    },

    {
      year: "2023",
      role: "Academic Counsellor",
      company: "UpGrad",
      points: [
        "Analyzed student engagement and course completion patterns.",
        "Maintained CRM datasets to ensure reporting accuracy.",
        "Supported operational teams with data insights for retention strategies.",
        "Collaborated with internal teams to improve student engagement initiatives."
      ]
    }

  ]

  return (

    <section id="experience" className="max-w-5xl mx-auto px-6 py-28">

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-20"
      >
        Experience
      </motion.h2>


      <div className="relative border-l border-white/20 pl-10 space-y-16">

        {experiences.map((exp, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >

            <div className="absolute -left-11.5 top-1 w-4 h-4 bg-indigo-400 rounded-full shadow-lg shadow-indigo-500/40"></div>

            <p className="text-sm text-indigo-400 mb-1">
              {exp.year}
            </p>

            <h3 className="text-xl font-semibold mb-4">
              {exp.role} • {exp.company}
            </h3>

            <ul className="space-y-2 text-gray-300">

              {exp.points.map((point, i) => (

                <li key={i} className="flex gap-2">
                  <span className="text-indigo-400">•</span>
                  {point}
                </li>

              ))}

            </ul>

          </motion.div>

        ))}

      </div>

    </section>

  )

}