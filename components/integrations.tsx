"use client"

import { motion } from "framer-motion"

const logos = Array.from({ length: 6 }).map((_, i) => ({ id: i, alt: `Integration ${i + 1}` }))

export function Integrations() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold md:text-4xl">Seamlessly integrates</h2>
        <p className="mt-2 text-white/70">Works with the tools you already use.</p>
      </div>
      <div className="mt-8 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 md:grid-cols-6">
        {logos.map((l, i) => (
          <motion.div
            key={l.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="flex items-center justify-center rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur"
          >
            <img src="/integration-logo-monochrome.png" alt={`${l.alt} logo`} className="opacity-80" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
