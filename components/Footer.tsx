"use client"

export default function Footer() {

  return (

    <footer className="border-t border-white/10 mt-24">

      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">

        {/* Left Column */}

        <div>

          <h3 className="text-xl font-semibold mb-3">
            Jahanvi Gautam
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed">
            Business & Data Analyst focused on transforming
            operational data into actionable insights and
            business decisions.
          </p>

        </div>


        {/* Middle Column */}

        <div>

          <h4 className="text-sm font-semibold mb-4 uppercase text-gray-400">
            Navigation
          </h4>

          <div className="flex flex-col gap-2 text-sm">

            <a href="#about" className="hover:text-indigo-400 transition">
              About
            </a>

            <a href="#skills" className="hover:text-indigo-400 transition">
              Tech Stack
            </a>

            <a href="#experience" className="hover:text-indigo-400 transition">
              Experience
            </a>

            <a href="#projects" className="hover:text-indigo-400 transition">
              Case Studies
            </a>

            <a href="#contact" className="hover:text-indigo-400 transition">
              Contact
            </a>

          </div>

        </div>


        {/* Right Column */}

        <div>

          <h4 className="text-sm font-semibold mb-4 uppercase text-gray-400">
            Contact
          </h4>

          <div className="flex flex-col gap-2 text-sm">

            <a
              href="https://www.linkedin.com/in/jahanvigautam/"
              target="_blank"
              className="hover:text-indigo-400 transition"
            >
              LinkedIn
            </a>

            <a
              href="mailto:jahanvi1500@gmail.com"
              className="hover:text-indigo-400 transition"
            >
              Email
            </a>

            <a
              href="/jahanvi-gautam-resume.pdf"
              download
              className="hover:text-indigo-400 transition"
            >
              Download Resume
            </a>

          </div>

        </div>

      </div>


      {/* Bottom Bar */}

      <div className="border-t border-white/10 py-6 text-center text-xs text-gray-500">

        © {new Date().getFullYear()} Jahanvi Gautam. All rights reserved.

      </div>

    </footer>

  )

}