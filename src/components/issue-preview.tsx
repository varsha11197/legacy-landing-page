"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function IssuePreview() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="preview"
      ref={sectionRef}
      className="relative py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* Magazine Cover */}
          <div
            className={`relative mx-auto w-full max-w-md transition-all duration-1000 ${visible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-2xl shadow-primary/10">
              <Image
                src="/images/issue.png"
                alt="LEGACY Magazine Issue cover - Icons of Influence"
                fill
                sizes="(max-width: 1024px) 100vw, 448px"
                className="object-cover"
              />
              <div className="absolute inset-0 rounded-3xl border border-primary/10" />
            </div>
            {/* Decorative shadow */}
            <div className="absolute -bottom-4 left-6 right-6 -z-10 h-full rounded-3xl bg-primary/10 blur-md" />
          </div>

          {/* Content */}
          <div className="text-center lg:text-left">
            <h2
              className={`font-serif text-3xl leading-tight text-foreground transition-all duration-700 delay-300 md:text-4xl lg:text-5xl ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
            >
              <span className="text-balance">
                A Preview of{" "}
                <span className="italic text-primary">Issue</span>
              </span>
            </h2>

            <div
              className={`mx-auto mt-3 h-px w-16 bg-primary transition-all duration-700 delay-[350ms] lg:mx-0 ${visible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                }`}
            />

            <p
              className={`mt-6 font-serif text-xl text-primary transition-all duration-700 delay-[400ms] ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
            >
              LEGACY: Icons of Influence
            </p>

            <p
              className={`mt-2 text-sm tracking-[0.15em] uppercase text-muted-foreground transition-all duration-700 delay-[450ms] ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
            >
              Coming March 2025
            </p>

            <p
              className={`mt-8 text-base leading-relaxed text-muted-foreground transition-all duration-700 delay-500 md:text-lg ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
            >
              Our debut issue celebrates the visionaries who define modern influence —
              from empire-builders to cultural architects. Expect cinematic
              storytelling, high-impact visuals, and the refinement that only LEGACY
              delivers.
            </p>

            <a
              href="#join"
              className={`mt-10 inline-block rounded-full bg-primary px-8 py-3.5 text-xs tracking-[0.2em] uppercase text-primary-foreground transition-all duration-700 delay-[600ms] hover:bg-primary/90 ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
            >
              Get Notified on Launch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
