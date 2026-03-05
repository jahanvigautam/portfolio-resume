"use client"

import { motion } from "framer-motion"

export default function Projects() {

  const projects = [

    {
      title: "Customer Support Ticket Intelligence",
      problem:
        "Support teams struggled to identify recurring technical issues across large ticket datasets.",
      analysis:
        "Analyzed ticket data using SQL and Python to detect patterns and categorize recurring issues.",
      insight:
        "Identified clusters of repeated configuration issues affecting user workflows.",
      tools: ["SQL", "Python", "Data Analysis"]
    },

    {
      title: "Sales Funnel Conversion Analysis",
      problem:
        "Conversion rates across the sales funnel were inconsistent.",
      analysis:
        "Examined customer funnel metrics using SQL and Excel.",
      insight:
        "Identified key drop-off stages where engagement strategies could improve conversion.",
      tools: ["SQL", "Excel", "Analytics"]
    },

    {
      title: "Business Intelligence Dashboard",
      problem:
        "Operational teams lacked centralized KPI visibility.",
      analysis:
        "Built dashboards aggregating operational metrics and performance indicators.",
      insight:
        "Provided stakeholders with clear visibility into trends and performance.",
      tools: ["Power BI", "Tableau", "Data Visualization"]
    }

  ]

  return (

    <section id="projects" className="max-w-6xl mx-auto px-6 py-28">

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-20"
      >
        Case Studies
      </motion.h2>


      <div className="grid md:grid-cols-3 gap-8">

        {projects.map((project, index) => (

          <motion.div
            key={index}
            whileHover={{ scale: 1.04 }}
            className="group p-8 border border-white/10 rounded-xl backdrop-blur transition hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-500/20"
          >

            <h3 className="text-xl font-semibold mb-6 group-hover:text-indigo-400 transition">
              {project.title}
            </h3>

            <div className="space-y-4 text-gray-300 text-sm leading-relaxed">

              <p>
                <span className="text-indigo-400 font-medium">Problem:</span>{" "}
                {project.problem}
              </p>

              <p>
                <span className="text-indigo-400 font-medium">Analysis:</span>{" "}
                {project.analysis}
              </p>

              <p>
                <span className="text-indigo-400 font-medium">Insight:</span>{" "}
                {project.insight}
              </p>

            </div>


            <div className="flex flex-wrap gap-2 mt-6">

              {project.tools.map((tool, i) => (

                <span
                  key={i}
                  className="text-xs px-3 py-1 border border-white/20 rounded-full"
                >
                  {tool}
                </span>

              ))}

            </div>

          </motion.div>

        ))}

      </div>

    </section>

  )

}