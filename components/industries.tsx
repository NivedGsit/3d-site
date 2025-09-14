"use client"

import { motion } from "framer-motion"
import { Building2, Truck, Factory, ShoppingCart, Globe } from "lucide-react"

const items = [
  { icon: Building2, label: "Importers" },
  { icon: Globe, label: "Exporters" },
  { icon: Truck, label: "Logistics" },
  { icon: Factory, label: "Manufacturers" },
  { icon: ShoppingCart, label: "Retail / E‑commerce" },
]

export function Industries() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-center text-3xl font-semibold md:text-4xl">Industries we serve</h2>
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {items.map((it, i) => {
          const Icon = it.icon
          return (
            <motion.div
              key={it.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur transition hover:bg-white/10"
            >
              <div className="mb-2 transform rounded-xl bg-white/5 p-3 ring-1 ring-white/10 transition will-change-transform group-hover:scale-105 group-hover:blur-[0.1px]">
                <Icon className="h-6 w-6 text-cyan-400" aria-hidden="true" />
              </div>
              <span className="text-sm text-white/80">{it.label}</span>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
