"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

const testimonials = [
  {
    quote: "TradeFlow transformed our cross-border operations. We ship faster with full compliance.",
    name: "Sara K.",
    title: "Head of Ops, AeroTrade",
    logoAlt: "AeroTrade",
  },
  {
    quote: "Visibility and automation helped us reduce errors by 45%. A must-have platform.",
    name: "Daniel M.",
    title: "Supply Chain Manager, EcoGoods",
    logoAlt: "EcoGoods",
  },
  {
    quote: "Payments are smooth and predictable. Our partners love it.",
    name: "Priya N.",
    title: "Finance Director, Globex",
    logoAlt: "Globex",
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5000)
    return () => clearInterval(id)
  }, [])
  const t = testimonials[index]

  return (
    <section className="mx-auto max-w-4xl px-4 py-20 text-center">
      <h2 className="text-3xl font-semibold md:text-4xl">Trusted by modern teams</h2>
      <div className="relative mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur"
          >
            <p className="text-lg text-white/90">“{t.quote}”</p>
            <div className="mt-4 text-white/70">
              {t.name} — {t.title}
            </div>
            <div className="mt-4 flex items-center justify-center">
              <img src="/monochrome-logo.png" alt={`${t.logoAlt} logo`} className="opacity-80" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex justify-center gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to testimonial ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 w-2 rounded-full ${i === index ? "bg-cyan-400" : "bg-white/30"}`}
          />
        ))}
      </div>
    </section>
  )
}
