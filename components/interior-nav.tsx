"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

interface NavItem {
  href: string
  label: string
}

interface InteriorNavProps {
  prev?: NavItem
  next?: NavItem
}

export function InteriorNav({ prev, next }: InteriorNavProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      className={`fixed bottom-14 left-6 right-6 lg:left-12 lg:right-12 z-40 flex items-center gap-4 justify-between pointer-events-none transition-[opacity,visibility] duration-300 ${
        visible ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
    >
      {prev ? (
        <Link
          href={prev.href}
          className="text-sm font-light pointer-events-auto bg-black text-white px-4 py-3 hover:opacity-60 transition-opacity"
        >
          ← {prev.label}
        </Link>
      ) : (
        <span className="w-0" />
      )}
      {next ? (
        <Link
          href={next.href}
          className="text-sm font-light pointer-events-auto bg-black text-white px-4 py-3 hover:opacity-60 transition-opacity"
        >
          {next.label} →
        </Link>
      ) : (
        <span className="w-0" />
      )}
    </div>
  )
}
