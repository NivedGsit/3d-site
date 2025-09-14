"use client"

import { motion } from "framer-motion"
import { XCircle, CheckCircle2, Shield } from "lucide-react"

export function WhyChooseUs() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20">
      <div className="grid items-start gap-8 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
        >
          <div className="mb-3 flex items-center gap-2">
            <XCircle className="h-5 w-5 text-white/60" aria-hidden="true" />
            <h3 className="text-xl font-semibold">Traditional Trading</h3>
          </div>
          <ul className="mt-2 space-y-2 text-white/70">
            <li>• Fragmented systems</li>
            <li>• Manual compliance checks</li>
            <li>• Hidden fees and delays</li>
            <li>• Limited visibility</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
        >
          <div className="absolute -top-4 right-6 flex items-center gap-2 rounded-full border border-white/10 bg-gradient-to-r from-cyan-400/20 to-emerald-400/20 px-3 py-1 text-sm text-white/90 shadow-sm backdrop-blur">
            <Shield className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            Secure by design
          </div>
          <div className="mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            <h3 className="text-xl font-semibold">Our SaaS</h3>
          </div>
          <ul className="mt-2 space-y-2 text-white/80">
            <li>• Unified platform and APIs</li>
            <li>• Automated global compliance</li>
            <li>• Transparent fees, faster settlement</li>
            <li>• Real-time end-to-end visibility</li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
