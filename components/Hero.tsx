"use client"

import { Arimo } from "next/font/google"
import Image from "next/image"
import Link from "next/link"
import { m as motion, type Variants } from "framer-motion"
import { useEffect, useRef } from "react"
import dynamic from "next/dynamic"
import CalorieStat from "./ui/CalorieStat"
import HeartRateStat from "./ui/HeartRateStat"
import MuscleActivation from "./ui/Muscle"
import BloodPressure from "./ui/BloodPressure"
const LightRays = dynamic(() => import("./ui/LightRays"), { ssr: false })
import bg from "../assets/muscles-wallpaper-5120x2880-photoaidcom-greyscale.jpg"

const arimo = Arimo({
  variable: "--font-arimo",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
})

const reveal: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
}

const fastReveal: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
}

export default function Hero() {
  const imgRef = useRef<HTMLImageElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const hoverRef = useRef(false)
  const posRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef(0)

  // Mouse parallax is applied straight to the DOM (no React re-renders),
  // batched into one write per animation frame.
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return
    const apply = () => {
      rafRef.current = 0
      const { x, y } = posRef.current
      if (imgRef.current) {
        imgRef.current.style.transform = `scale(${hoverRef.current ? 1.02 : 1}) translate(${x * 2}px, ${y * 2}px)`
      }
      if (glowRef.current) {
        glowRef.current.style.background = `radial-gradient(circle at ${50 + x * 10}% ${30 + y * 5}%, rgba(220,38,38,0.035) 0%, transparent 60%)`
      }
    }
    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      }
      if (!rafRef.current) rafRef.current = requestAnimationFrame(apply)
    }
    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      {/* =========================================================
          HERO - CINEMATIC MASTER
      ========================================================= */}
      <section
        className={`
          relative
          h-[100svh]
          min-h-[680px]
          w-full
          overflow-hidden
          bg-black
          text-white
          ${arimo.className}
        `}
        onMouseEnter={() => { hoverRef.current = true }}
        onMouseLeave={() => { hoverRef.current = false }}
      >
        {/* IMAGE */}
        <Image
          ref={imgRef}
          src={bg}
          alt="Athlete back under dramatic lighting"
          fill
          priority
          sizes="100vw"
          className="
            absolute inset-0 z-0
            object-cover object-center
            transition-transform duration-[8s] ease-out
          "
        />

        {/* CINEMATIC OVERLAYS - MORE TRANSPARENT */}
        <div className="absolute inset-0 z-[1] bg-black/15" />
        <div className="absolute inset-0 z-[1] bg-[linear-gradient(90deg,rgba(0,0,0,.75)_0%,rgba(0,0,0,.30)_28%,rgba(0,0,0,.02)_50%,rgba(0,0,0,.10)_100%)]" />
        <div className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(0,0,0,.08)_0%,transparent_40%,rgba(0,0,0,.80)_100%)]" />

        {/* Subtle mouse-follow light */}
        <div
          ref={glowRef}
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{
            background: "radial-gradient(circle at 50% 30%, rgba(220,38,38,0.035) 0%, transparent 60%)",
          }}
        />

        {/* LIGHT RAYS - MORE VISIBLE */}
        <div className="pointer-events-none absolute inset-0 top-[-10px] z-[5] opacity-[0.9]">
          <LightRays
            raysOrigin="top-center"
            raysColor="#ffffff"
            raysSpeed={0.55}
            lightSpread={1.9}
            rayLength={1}
            followMouse={true}
            mouseInfluence={0.025}
            noiseAmount={0.12}
            distortion={0.025}
            flickerOnAppear
            className="custom-rays"
          />
        </div>

        {/* Very subtle grid */}
        <div
          className="
            pointer-events-none absolute inset-0 z-[6]
            opacity-[0.025]
            [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)]
            [background-size:80px_80px]
          "
        />


        {/* =========================================================
            CENTER STATEMENT - TRANSPARENT & ELEGANT
        ========================================================= */}
        <div className="absolute left-1/2 top-[26%] z-30 w-full -translate-x-1/2 px-6 text-center md:top-[24%]">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={reveal}
            transition={{ delay: 0.32 }}
            className="
              mt-32
              text-[clamp(4.5rem,10vw,10rem)]
              font-bold
              leading-[0.82]
              tracking-[-0.07em]
              [text-shadow:0_0_80px_rgba(0,0,0,0.3)]
            "
          >
            <div className="flex flex-col items-center">
              <span className="block text-white/90 tracking-[-0.08em]">
                Built.
              </span>
              <span className="block text-zinc-400/70 -mt-4 md:-mt-6 lg:-mt-8 tracking-[-0.06em]">
                Not Born.
              </span>
            </div>
          </motion.h1>

          {/* =========================================================
    MANIFESTO - SYSTEM STATEMENT
========================================================= */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
            transition={{ delay: 0.44 }}
            className="mx-auto mt-7 flex max-w-[420px] items-center justify-center gap-4"
          >
            {/* left signal */}
            <div className="hidden h-8 w-px bg-gradient-to-b from-transparent via-red-500/30 to-transparent sm:block" />

            <div className="text-left">

              {/* statement */}
              <p
                className="
                  text-sm
                  font-light
                  leading-[1.6]
                  tracking-[0.04em]
                  text-zinc-200/85
                  [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]
                "
              >
                The body is the project.
                <br />
                <span className="text-zinc-400">
                  The work is the proof.
                </span>
              </p>
            </div>

            {/* right signal */}
            <div className="hidden h-8 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent sm:block" />
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
            transition={{ delay: 0.54 }}
            className="mt-4 flex items-center justify-center gap-3"
          >
            <Link
              href="/pricing"
              className="
              group relative flex h-11 items-center justify-center
              overflow-hidden bg-red-600 px-8
              text-xs font-semibold uppercase tracking-[0.2em]
              active:scale-[0.97]
              transition-all duration-300
              hover:bg-red-500 hover:scale-[1.03]
              shadow-lg shadow-red-500/10
              border border-white/5
            "
            >
              <span className="relative z-10">Join</span>
              <span className="absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-500 group-hover:translate-x-0" />
            </Link>

            <Link
              href="#services"
              className="
      group flex h-11 items-center gap-2
      border border-white/20 bg-white/[0.03] px-7
      text-xs uppercase tracking-[0.2em] text-zinc-200
      active:scale-[0.97]
      transition-all duration-300
      hover:border-white/25 hover:text-white hover:bg-white/[0.06]
    "
            >
              Discover
              <span className="text-sm text-zinc-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-zinc-400">
                →
              </span>
            </Link>
          </motion.div>

          {/* Phone: the anchored callouts do not fit, so show the same readings as a compact row */}
          <dl className="mx-auto mt-8 grid max-w-[340px] grid-cols-4 gap-2 md:hidden">
            {[["99", "SpO2"], ["118", "mmHg"], ["121", "bpm"], ["251", "kcal"]].map(([v, u]) => (
              <div key={u} className="border-t border-red-500/50 pt-2 text-left">
                <dd className="text-lg font-medium leading-none tracking-tight text-white">{v}</dd>
                <dt className="mt-1 text-[11px] uppercase tracking-[0.14em] text-zinc-400">{u}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* =========================================================
            BODY-ANCHORED STATS (UNCHANGED POSITIONS)
        ========================================================= */}
        <div className="absolute left-[35%] top-[60%] z-20 hidden md:block">
          <CalorieStat delay={0.5} />
        </div>
        <div className="absolute right-[35%] bottom-[45%] z-20 hidden md:block">
          <HeartRateStat />
        </div>
        <div className="absolute top-[40%] left-[35%] z-20 hidden md:block">
          <MuscleActivation />
        </div>
        <div className="absolute top-[45%] right-[32%] z-20 hidden md:block">
          <BloodPressure />
        </div>



        {/* Corner marks */}
        <div className="pointer-events-none absolute bottom-[72px] left-6 z-30 size-4 border-b border-l border-white/5 md:left-10" />
        <div className="pointer-events-none absolute bottom-[72px] right-6 z-30 size-4 border-b border-r border-white/5 md:right-10" />
      </section>
    </>
  )
}