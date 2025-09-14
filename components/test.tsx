"use client"

import React, { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger" 
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";  // 👈 import it

gsap.registerPlugin(ScrollTrigger) 

const Test = () => {
  const $follower = useRef<HTMLDivElement>(null)
  const $container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const xTo = gsap.quickTo($follower.current, "x", {
        duration: 0.6,
        ease: "power3",
      })

      const yTo = gsap.quickTo($follower.current, "y", {
        duration: 0.6,
        ease: "power3",
      })

      const showCursor = () => {
        gsap.to($follower.current, { autoAlpha: 1, scale: 1, duration: 0.3 })
      }

      const hideCursor = () => {
        gsap.to($follower.current, { autoAlpha: 0, scale: 0.8, duration: 0.3 })
      }

      const moveCursor = (e: MouseEvent) => {
        xTo(e.clientX)
        yTo(e.clientY)
      }

      const container = $container.current
      if (container) {
        container.addEventListener("mousemove", moveCursor)
        container.addEventListener("mouseenter", showCursor)
        container.addEventListener("mouseleave", hideCursor)
      }

      return () => {
        if (container) {
          container.removeEventListener("mousemove", moveCursor)
          container.removeEventListener("mouseenter", showCursor)
          container.removeEventListener("mouseleave", hideCursor)
        }
      }
    })

    return () => {
      ctx.revert()
    }
  }, [])

  const textRef = useRef<HTMLDivElement>(null)
  const scrollDiv = useRef<HTMLDivElement>(null)

  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

useEffect(() => {
    gsap.to(textRef.current, {
      x: "-100%",
      duration: 1,
      scrollTrigger: {
        trigger: scrollDiv.current,
        start: "top 10%",
        end: "bottom 20%",
        scrub: 3,
        pin:true,
      },
    })
  }, [])

  return (
    <div className="relative">
      
      <section className="h-[50vh] z-[1000] relative bg-slate-950 flex items-center justify-center flex-col">
          <div className="text-center text-3xl font-semibold md:text-4xl">Traders from more than 150 countries have registered</div>
          <p className="text-white/70 text-center w-1/2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore amet dolores libero provident corporis, tempore vel enim sequi recusandae quo veritatis optio nobis odio debitis perferendis. Saepe quo alia.</p>
    </section>
    <div
      ref={$container}
      className="w-full h-screen bg-black z-5 relative overflow-hidden"
    >
      {/* Custom cursor */}
      <div
        ref={$follower}
        className="pointer-events-none z-5 fixed left-0 top-0 aspect-square w-[50vmin] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full will-change-transform opacity-0"
      >
        <div className="h-full w-full animate-spin-slow bg-gradient-to-r from-cyan-700 to-amber-600"></div>
      </div>

      <div className="absolute inset-0 backdrop-blur-3xl z-10"></div>

      <div
    className="absolute inset-0 z-20 pointer-events-none"
    style={{
      background:
        "radial-gradient(circle at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.7) 100%)",
    }}
  ></div>

      {/* Content */}
      <div className="grid grid-cols-2 gap-1 h-full z-10 absolute top-0 left-0 w-full" ref={ref}>
        <div className="w-full h-full flex flex-col gap-1">
          <div className="h-1/2 bg-slate-950 w-full mr-2 flex justify-center items-center flex-col">
          <div className="text-3xl font-semibold md:text-4xl">{inView ? <CountUp end={342} /> : 0}K<span className="text-green-600">+</span></div>
          <p className=" text-white/70">Paid out to Fxology Traders</p>
          </div>
          <div className="h-1/2 bg-transparent w-full grid grid-cols-3 gap-1">
            <div className="h-full bg-slate-950 w-full mr-2">
             
            </div>
            <div className="h-full bg-slate-950 w-full flex items-end flex-col col-span-2 p-10">
            <div className="text-center text-3xl font-semibold md:text-4xl">{inView ? <CountUp end={150} /> : 0}<span className="text-green-600">+</span></div>
            <p className=" text-white/70">Happy Customers</p>
            </div>
          </div>
        </div>
        <div className="w-full h-full flex flex-col gap-1">
          <div className="h-1/2 bg-transparent w-full grid grid-cols-3 gap-1">
            <div className="h-full bg-slate-950 w-full mr-2 flex justify-end items-start flex-col p-10 col-span-2">
            <div className="text-center text-3xl font-semibold md:text-4xl">{inView ? <CountUp end={8} /> : 0}K<span className="text-green-600">+</span></div>
            <p className="text-center text-white/70">No of Fxology Traders</p>
            </div>
            <div className="h-full bg-slate-950 w-full mr-2"></div>
          </div>
          <div className="h-1/2 bg-transparent w-full">
            <div className="h-full bg-slate-950 w-full mr-2 flex justify-center items-center flex-col">
            <div className="text-center text-3xl font-semibold md:text-4xl">{inView ? <CountUp end={16} /> : 0}<span className="text-green-600">h</span></div>
            <p className="text-center text-white/70">Avg payout processing time</p>
            </div>
          </div>
        </div>
      </div>
    </div>

<div className="h-[80vh] z-[1000] relative bg-slate-950" ref={scrollDiv}>
    <section className="h-full flex items-center justify-center overflow-x-hidden overflow-y-hidden">
          <div className="text-center text-[40vw] font-semibold uppercase text-nowrap translate-x-[40%]" ref={textRef}>And many more</div>
    </section>
    </div>

    </div>
  )
}

export default Test
