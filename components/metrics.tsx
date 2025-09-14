"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"

function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = useState(0)
  const startRef = useRef<number | null>(null)
  useEffect(() => {
    let raf: number
    const step = (ts: number) => {
      if (startRef.current === null) startRef.current = ts
      const progress = Math.min((ts - startRef.current) / duration, 1)
      setValue(Math.floor(progress * target))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])
  return value
}

export function Metrics() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })
  const trades = useCountUp(inView ? 10000 : 0, 1200)
  const uptime = useCountUp(inView ? 98 : 0, 1200)
  const clients = useCountUp(inView ? 200 : 0, 1200)

  return (
    <section ref={ref} className="mx-auto max-w-6xl px-4 py-20">
      <div className="grid gap-6 rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur sm:grid-cols-3">
        <div>
          <div className="text-4xl font-bold">{trades.toLocaleString()}+</div>
          <div className="mt-2 text-white/70">trades processed monthly</div>
        </div>
        <div>
          <div className="text-4xl font-bold">{uptime}%</div>
          <div className="mt-2 text-white/70">uptime</div>
        </div>
        <div>
          <div className="text-4xl font-bold">{clients}+</div>
          <div className="mt-2 text-white/70">global clients</div>
        </div>
      </div>
    </section>
  )
}
