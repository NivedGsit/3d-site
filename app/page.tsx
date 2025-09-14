import { NavBar } from "@/components/nav-bar"
import  Hero from "@/components/hero"
import { HowItWorks } from "@/components/how-it-works"
import { Features } from "@/components/features"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Industries } from "@/components/industries"
import { Testimonials } from "@/components/testimonials"
import { Pricing } from "@/components/pricing"
import { Integrations } from "@/components/integrations"
import { FAQ } from "@/components/faq"
import { Metrics } from "@/components/metrics"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"
import Marquee from "@/components/marquee"
import Test from "@/components/test"
import {BackgroundBeams}  from "@/components/join-waitlist"
import WhatIs from "@/components/what-is"

export default function Page() {
  return (
    <main className="min-h-dvh bg-slate-950 text-white relative">
      {/* subtle background gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(60%_60%_at_50%_-10%,rgba(34,211,238,0.07),transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(40%_40%_at_80%_20%,rgba(16,185,129,0.06),transparent)]"
      />
      <NavBar />
      <Hero />
      <WhatIs/>
      <HowItWorks />
      <Test/>
      <Features />
      <Marquee/>
      {/* <WhyChooseUs /> */}
      <Industries />
      {/* <Testimonials /> */}
      {/* <Pricing />
      <Integrations />
      <FAQ />
      <Metrics />
      <FinalCTA /> */}
      {/* <BackgroundBeams /> */}
      <Footer />
    </main>
  )
}
