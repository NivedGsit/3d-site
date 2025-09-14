"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { CheckCircle2 } from "lucide-react"
import { useRef } from "react"

const steps = [
  { title: "Connect", desc: "Securely onboard suppliers, banks, and partners in minutes." },
  { title: "Trade", desc: "Execute global transactions with transparent fees and best rates." },
  { title: "Track", desc: "Monitor shipments, payments, and compliance in real time." },
  { title: "Grow", desc: "Scale operations with automation and actionable insights." },
]

// Child component to keep hooks at component top-level (avoids hook-in-loop issues)
function StepCard(props) {
  const { index, total, progress, title, desc } = props

  // Each card animates in its own progress window so they appear one by one
  const windowSize = 1 / (total + 1)
  const start = index * windowSize
  const end = (index + 1) * windowSize

  const x = useTransform(progress, [0, start, end, 1], [120, 120, 0, 0])
  const opacity = useTransform(progress, [0, start, end, 1], [0, 0, 1, 1])

  // Soft cyan glow using box-shadow; avoids extra overlay markup/classes
  const glowShadow = useTransform(
    progress,
    [start - windowSize * 0.25, start, end, end + windowSize * 0.25],
    [
      "0px 0px 0px rgba(6,182,212,0)",
      "0px 0px 30px rgba(6,182,212,0.35)",
      "0px 0px 30px rgba(6,182,212,0.35)",
      "0px 0px 0px rgba(6,182,212,0)",
    ],
  )

  return (
    <motion.div
      style={{ x, opacity, boxShadow: glowShadow }}
      className="relative rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
    >
      {/* gradient glow that fades in as the card enters view */}
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-l from-cyan-400/25 via-transparent to-transparent blur-xl" />
        <div className="absolute inset-0 rounded-2xl ring-1 ring-cyan-400/15" />
      </motion.div>

      <div className="mb-3 flex items-center gap-2">
        <CheckCircle2 className="h-[150px] w-5 text-emerald-400" aria-hidden="true" />
        <span className="text-sm uppercase tracking-wide text-white/60">
          {index + 1}. {title}
        </span>
      </div>
      <p className="text-white/80">{desc}</p>
    </motion.div>
  )
}

export function HowItWorks() {
  // Remove TS generic to avoid any parsing edge-cases
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  return (
    <>
    <section id="resources" ref={sectionRef} className="relative h-[280vh] z-[1000] bg-slate-950">
      <div className="sticky top-0 mx-auto h-screen max-w-6xl px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-semibold md:text-4xl">How it works</h2>
          <p className="mt-3 text-white/70">
            From onboarding to scale, a streamlined workflow designed for global trade.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-2">
          {steps.map((s, i) => (
            <StepCard
              key={s.title}
              index={i}
              total={steps.length}
              progress={scrollYProgress}
              title={s.title}
              desc={s.desc}
            />
          ))}
        </div>
      </div>
    </section>
    </>
  )
}
