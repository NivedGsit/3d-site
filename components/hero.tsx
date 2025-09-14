"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Spline from "@splinetool/react-spline";


const Hero = () => {
  return (
    <section className="relative overflow-hidden min-h-[70vh] md:h-[80vh] flex justify-center items-center">
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(40%_40%_at_70%_10%,rgba(16,185,129,0.08),transparent)]"
        aria-hidden="true"
      />
    

      <div className="relative h-full w-full md:h-full md:flex-1">
        <div className="h-full ml-[400px]">
        {/* <iframe src='https://my.spline.design/reactiveorb-I7qYbi4nCIEgJ4Ta7lDO0pMH/' frameborder='0' width='100%' height='100%'></iframe> */}
        {/* <Orb/> */}
        <Spline scene="https://prod.spline.design/wiC42fj6XHVhblVp/scene.splinecode" />
        {/* <iframe src='https://my.spline.design/reactiveorb-Tc1yZn3dNcq8krSgfOUwqnvJ/' frameBorder={0} width='100%' height='100%'></iframe> */}
        </div>
        <div className="absolute top-0 left-0 h-full w-3/4 flex justify-center items-center text-center">
        <motion.div
            initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-full"
          >
            <h1 className="text-balance text-4xl font-semibold leading-tight md:text-6xl">
              <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Smarter Trading. Simplified.
              </span>
            </h1>
            <p className="mt-4 text-pretty text-base text-white/70 md:text-lg">
              The all-in-one SaaS platform that empowers businesses to trade globally with ease, speed, and confidence.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row absolute w-full">
              <a href="#pricing">
                <Button className="h-11 rounded-xl bg-cyan-500 px-6 text-slate-950 transition hover:bg-cyan-400">
                  Start Free Trial
                </Button>
              </a>
              <a href="#contact">
                <Button
                  variant="outline"
                  className="h-11 rounded-xl border-white/20 bg-white/5 px-6 text-white hover:bg-white/10"
                >
                  Book a Demo
                </Button>
              </a>
            </div>
            
          </motion.div>
        </div>
          
        

      </div>


    </section>
  )
}


export default Hero
