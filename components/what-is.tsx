"use client"

import React, { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { GlareCard } from "./glareCard"

gsap.registerPlugin(ScrollTrigger)

const WhatIs = () => {
  const para1 = useRef<HTMLParagraphElement>(null)
  const para2 = useRef<HTMLParagraphElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // dynamically import SplitText ONLY on client
    import("gsap/SplitText").then(({ SplitText }) => {
      if (para1.current && para2.current) {
        const split1 = new SplitText(para1.current, { type: "words" })
        const split2 = new SplitText(para2.current, { type: "words" })

        gsap.from(split1.words, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            scrub: 1,
          },
          duration: 1,
          color: "black",
          opacity: 0,
          ease: "power3.out",
          stagger: 0.05,
        })

        gsap.from(split2.words, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            scrub: 1,
          },
          duration: 1,
          color: "black",
          opacity: 0,
          ease: "power3.out",
          stagger: 0.05,
          delay: 0.5,
        })
      }
    })
  }, [])

  return (
    <div className="grid grid-cols-2" ref={containerRef}>
      <div className="flex justify-center items-center">
        <GlareCard>
          <div className="text-3xl font-bold text-center flex justify-center items-center">
            TradeFlow
          </div>
        </GlareCard>
      </div>
      <div className="flex flex-col gap-5">
        <span className="text-lg font-semibold rounded-full p-3 border-2 border-white w-fit">
          What is TradeFlow?
        </span>
        <div className="text-3xl font-bold text-center w-1/2">
          Trade on Forex and other markets with capital up to 640,000 USD!
        </div>
        <div className="flex flex-col gap-5">
          <p className="text-md w-3/4" ref={para1}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut maxime
            aspernatur dolores ab modi atque aliquam, corporis consequuntur esse
            facilis!
          </p>
          <p className="text-md w-3/4" ref={para2}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ut maxime
            aspernatur dolores ab modi atque aliquam, corporis consequuntur esse
            facilis!
          </p>
        </div>
      </div>
    </div>
  )
}

export default WhatIs
