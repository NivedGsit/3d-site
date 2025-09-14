"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/mo",
    features: ["Basic analytics", "Email support", "Community access"],
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$99",
    period: "/mo",
    features: ["Advanced insights", "Priority support", "Automation toolkit"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["SLA & SSO", "Dedicated support", "Custom integrations"],
    highlighted: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-semibold md:text-4xl">Pricing that scales</h2>
        <p className="mt-2 text-white/70">Choose a plan that fits your team.</p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {plans.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.06 }}
            className={`rounded-2xl p-0.5 ${p.highlighted ? "bg-gradient-to-br from-cyan-400/30 to-emerald-400/30" : "bg-white/10"}`}
          >
            <div
              className={`rounded-2xl border ${p.highlighted ? "border-white/10 bg-gradient-to-b from-white/10 to-white/5" : "border-white/10 bg-white/5"} p-6 backdrop-blur`}
            >
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-bold">{p.price}</span>
                <span className="text-white/60">{p.period}</span>
              </div>
              <ul className="mt-4 space-y-2 text-white/80">
                {p.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
              <Button
                className={`mt-6 w-full ${p.highlighted ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400" : "bg-white/10 hover:bg-white/15 text-white"}`}
              >
                {p.highlighted ? "Start Growth" : "Get Started"}
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
