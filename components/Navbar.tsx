"use client"

import { useEffect, useState } from "react"

export default function Navbar() {

  const [active, setActive] = useState("")
  const [dark, setDark] = useState(true)

  useEffect(() => {

    const sections = document.querySelectorAll("section")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      {
        threshold: 0.6
      }
    )

    sections.forEach((section) => observer.observe(section))

  }, [])


  const toggleTheme = () => {

    const html = document.documentElement

    if (dark) {
      html.classList.remove("dark")
    } else {
      html.classList.add("dark")
    }

    setDark(!dark)

  }


  const linkClass = (id: string) =>
    active === id
      ? "text-indigo-400"
      : "text-white hover:text-indigo-300 transition"


  return (

    <nav className="fixed top-0 w-full backdrop-blur bg-black/40 border-b border-white/10 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="font-semibold text-lg">
          Jahanvi
        </h1>


        <div className="flex gap-8 text-sm items-center">

          <a href="#about" className={linkClass("about")}>
            About
          </a>

          <a href="#skills" className={linkClass("skills")}>
            Tech
          </a>

          <a href="#experience" className={linkClass("experience")}>
            Experience
          </a>

          <a href="#projects" className={linkClass("projects")}>
            Projects
          </a>

          <a href="#contact" className={linkClass("contact")}>
            Contact
          </a>


          {/* Dark Mode Toggle */}

          <button
            onClick={toggleTheme}
            className="ml-4 px-3 py-1 border border-white/20 rounded-lg hover:bg-white/10 transition text-xs"
          >
            {dark ? "☀️" : "🌙"}
          </button>

        </div>

      </div>

    </nav>

  )

}