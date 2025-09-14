"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled
          ? "backdrop-blur supports-[backdrop-filter]:bg-slate-950/70 border-b border-white/10"
          : "bg-transparent"
      }`}
      aria-label="Primary"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-gradient-to-tr from-cyan-400 to-emerald-400" aria-hidden="true" />
          <span className="font-semibold tracking-tight">TradeFlow</span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {[
            { label: "Features", href: "#features" },
            { label: "Pricing", href: "#pricing" },
            { label: "Resources", href: "#resources" },
            { label: "About", href: "#about" },
            { label: "Contact", href: "#contact" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-white/75 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="#pricing" className="hidden md:block">
            <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">Sign Up</Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
