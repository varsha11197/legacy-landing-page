"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowDown } from "lucide-react"

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (el) el.classList.add("opacity-100")
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden animate-fade-in"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="LEGACY Magazine editorial cover"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <p
          className="mb-6 text-xs tracking-[0.4em] uppercase text-primary animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          A World of Legacy
        </p>

        <h1
          className="font-serif text-5xl leading-tight tracking-tight text-foreground opacity-0 animate-fade-in-up md:text-7xl lg:text-8xl"
          style={{ animationDelay: "0.5s" }}
        >
          <span className="text-balance">
            Some stories fade.
            <br />
            <span className="text-primary italic">Others build legacies.</span>
          </span>
        </h1>

        <p
          className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground opacity-0 animate-fade-in-up md:text-lg"
          style={{ animationDelay: "0.8s" }}
        >
          Welcome to LEGACY, the image-building magazine and multimedia platform
          devoted to the craft of shaping powerful personal and brand presence.
        </p>

        <p
          className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground opacity-0 animate-fade-in-up"
          style={{ animationDelay: "1s" }}
        >
          We celebrate the visionaries who lead, create, and inspire — the founders,
          tastemakers, and innovators shaping culture and defining the future.
        </p>

        {/* CTAs */}
        <div
          className="mt-12 flex flex-col items-center gap-4 opacity-0 animate-fade-in-up sm:flex-row sm:justify-center"
          style={{ animationDelay: "1.2s" }}
        >
          <a
            href="https://magazine1.digicomm.online/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-primary px-8 py-3.5 text-xs tracking-[0.2em] uppercase text-primary-foreground transition-all duration-300 hover:bg-primary/90"
          >
            Get Featured in LEGACY
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in" style={{ animationDelay: "2s" }}>
        <a href="#ethos" className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-primary" aria-label="Scroll down">
          <span className="text-[10px] tracking-[0.3em] uppercase">Discover</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
