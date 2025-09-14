"use client"

import { motion } from "framer-motion"
import { Activity, ShieldCheck, CreditCard, Globe2, Layers } from "lucide-react"

const features = [
  {
    icon: Activity,
    title: "Real-Time Market Insights",
    desc: "Live price feeds, trends, and alerts to inform every decision.",
  },
  {
    icon: Activity,
    title: "Seamless Transactions",
    desc: "Fast, secure cross-border payments with minimal fees feefef.",
  },
  {
    icon: ShieldCheck,
    title: "Automated Compliance",
    desc: "Built-in checks for KYC, AML, and export controls eefefe frfrf.",
  },
  { icon: Globe2, title: "Global Supplier Network", desc: "Discover vetted partners and expand your reach." },
  { icon: Layers, title: "Scalable SaaS", desc: "Modular features and flexible plans for growing teams." },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-full px-4 py-20 relative bg-slate-950 z-[1000]">
      <div className="mx-auto max-w-2xl text-center z-[1000] relative">
        <h2 className="text-balance text-3xl font-semibold md:text-4xl">Powerful features to trade with confidence</h2>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => {
          const Icon = f.icon
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative rounded-2xl"
            >
              <div
                className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-cyan-400/15 to-emerald-400/15 opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              >
                <div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    backgroundImage:
                      // subtle cyan diagonal stripes, 2px line then 8px gap
                      "repeating-linear-gradient(135deg, rgba(34,211,238,0.16) 0px, rgba(34,211,238,0.16) 2px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 10px)",
                    backgroundSize: "200% 200%",
                    animation: "featureLines 10s linear infinite",
                  }}
                />
              </div>
              {/* </CHANGE> */}
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10">
                  <Icon className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-white/70">{f.desc}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
      <style jsx>{`
        @keyframes featureLines {
          0% {
            background-position: 0% 0%;
          }
          100% {
            background-position: 200% 0%;
          }
        }
      `}</style>
      {/* </CHANGE> */}
    </section>
  )
}
