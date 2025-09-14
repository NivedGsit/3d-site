"use client"

import Image from "next/image"
import React, { useRef, useEffect } from "react"
import gsap from "gsap"

const Marquee = () => {
  const marqueeRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!marqueeRef.current) return

      const direction = e.deltaY > 0 ? 1 : -1

      gsap.to(marqueeRef.current, {
        x: direction === 1 ? "-50%" : "0%",
        duration: 10,
        repeat: -1,
        ease: "none",
        modifiers: {
          x: gsap.utils.unitize((x) => parseFloat(x) % -50), // seamless loop
        },
        overwrite: "auto",
      })

      gsap.to("#marquee img", { rotate: direction === 1 ? 0 : 180 })
    }

    window.addEventListener("wheel", handleWheel)
    return () => window.removeEventListener("wheel", handleWheel)
  }, [])

  // ✅ List of ticker texts
  const tickerTexts = [
    "Smarter Trading",
    "Global Markets",
    "Data-Driven Decisions",
    "Trade with Confidence",
    "Future of Trading",
    "Secure & Reliable",
    "Performance You Can Trust",
    "Innovation in Finance",
    "24/7 Market Access",
  ]

  return (
    <div className="h-[5vw] w-full bg-slate-950 overflow-hidden">
      <div
        className="flex items-center h-full w-max"
        ref={marqueeRef}
        id="marquee"
      >
        {/* Duplicate twice for seamless loop */}
        {[...Array(2)].map((_, j) => (
          <div key={j} className="flex gap-8">
            {tickerTexts.map((text, i) => (
              <div key={`${j}-${i}`} className="flex gap-8 items-center shrink-0">
                <h1 className="text-5xl font-semibold text-white">{text}</h1>
                <Image src="/arrow-br.svg" alt="arrow" height={60} width={60} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Marquee
