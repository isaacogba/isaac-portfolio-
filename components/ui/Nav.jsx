"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

const links = [
  { name: "home", path: "#home" },
  { name: "service", path: "#service" },
  { name: "resume", path: "#resume" },
  { name: "work", path: "#work" },
  { name: "contact", path: "#contact" },
];
const Nav = () => {
  const [activeHash, setActiveHash] = useState(() => {
    if (typeof window === "undefined") return "#home"
    return window.location.hash || "#home"
  })

  useEffect(() => {
    const sectionIds = links.map((link) => link.path.replace("#", ""))
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length) {
          const highest = visible.reduce((a, b) =>
            a.intersectionRatio > b.intersectionRatio ? a : b
          )
          setActiveHash(`#${highest.target.id}`)
        }
      },
      { root: null, rootMargin: "-50% 0px -40% 0px", threshold: 0.2 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="hidden md:flex gap-8">
      {links.map((link, index) => (
        <Link
          href={link.path}
          key={index}
          className={`${
            activeHash === link.path
              ? "text-accent border-b-2 border-accent pb-1"
              : "text-slate-300 hover:text-white"
          } capitalize font-medium transition-all duration-300 text-sm lg:text-base`}
        >
          {link.name}
        </Link>
      ))}
    </nav>
  )
}
export default Nav;