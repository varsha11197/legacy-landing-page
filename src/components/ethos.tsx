"use client"

import { useEffect, useRef, useState } from "react"

export function Ethos() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="ethos"
      ref={sectionRef}
      className="relative overflow-hidden py-20 lg:py-24"
    >
      {/* Decorative Line */}
      <div className="absolute left-1/2 top-0 h-24 w-px bg-gradient-to-b from-primary/40 to-transparent" />

      <div className="mx-auto max-w-4xl px-6 text-center">


        <h2
          className={`font-serif text-3xl leading-tight text-foreground transition-all duration-700 delay-100 md:text-5xl lg:text-6xl ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
        >
          <span className="text-balance">
            The Power of{" "}
            <span className="italic text-primary">Image-Building</span>
          </span>
        </h2>

        <div
          className={`mx-auto mt-4 h-px w-16 bg-primary transition-all duration-700 delay-200 ${visible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
            }`}
        />

        <p
          className={`mx-auto mt-10 max-w-2xl text-base leading-relaxed text-muted-foreground transition-all duration-700 delay-300 md:text-lg ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
        >
          LEGACY exists at the intersection of storytelling and strategy. We believe
          a legacy isn{"'"}t just what you achieve — it{"'"}s what you inspire.
        </p>

        <p
          className={`mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground transition-all duration-700 delay-[400ms] md:text-lg ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
        >
          Every profile we publish is built to be seen, shared, and remembered. From
          leaders of industry to emerging creators, we translate journeys into
          narratives of power, influence, and purpose.
        </p>

        <p
          className={`mx-auto mt-10 font-serif text-xl italic text-primary transition-all duration-700 delay-500 md:text-2xl ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
        >
          {"\""}We don{"'"}t chase trends — we craft timeless presence.{"\""}
        </p>
      </div>
    </section>
  )
}
