"use client"

import { motion } from "framer-motion"

export default function Contact() {

  return (

    <section id="contact" className="max-w-4xl mx-auto px-6 py-32 text-center">

      {/* Title */}

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold mb-10"
      >
        Let’s Connect
      </motion.h2>


      {/* Message */}

      <p className="text-gray-300 text-lg mb-10 leading-relaxed">
        I’m currently open to opportunities in
        <span className="text-indigo-400"> Business Analytics</span>,
        <span className="text-indigo-400"> Data Analysis</span>, and
        <span className="text-indigo-400"> Product Analytics</span>.
      </p>


      {/* Contact Buttons */}

      <div className="flex flex-wrap justify-center gap-6">

        <a
          href="https://www.linkedin.com/in/jahanvigautam/"
          target="_blank"
          className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
        >
          Connect on LinkedIn
        </a>

        <a
          href="mailto:jahanvi1500@gmail.com"
          className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
        >
          Email Me
        </a>

        <a
          href="/jahanvi-gautam-resume.pdf"
          download
          className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition"
        >
          Download Resume
        </a>

      </div>

    </section>

  )

}