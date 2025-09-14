"use client"

import { Button } from "@/components/ui/button"

export function FinalCTA() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-20">
      <div
        className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 to-emerald-400/20 blur-2xl"
        aria-hidden="true"
      />
      <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur">
        <h2 className="text-balance text-3xl font-semibold md:text-4xl">
          Trade smarter. Scale faster. Go global with TradeFlow.
        </h2>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#pricing">
            <Button className="h-11 rounded-xl bg-cyan-500 px-6 text-slate-950 transition hover:bg-cyan-400">
              Get Started Free
            </Button>
          </a>
          <a href="#contact">
            <Button
              variant="outline"
              className="h-11 rounded-xl border-white/20 bg-white/5 px-6 text-white hover:bg-white/10"
            >
              Request a Demo
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
