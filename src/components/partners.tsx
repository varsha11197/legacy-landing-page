"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowRight } from "lucide-react"

const offerings = [
  "Sponsored editorial features & brand spotlights",
  "Digital and print advertising",
  "Social and influencer collaborations",
  "Newsletter partnerships & cross-platform storytelling",
]

export function Partners() {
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
      id="partners"
      ref={sectionRef}
      className="relative py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-border bg-card px-6 py-20 text-center sm:px-12 lg:px-20">
          <h2
            className={`font-serif text-3xl leading-tight text-card-foreground transition-all duration-700 delay-100 md:text-5xl ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
          >
            <span className="text-balance">
              Enter a League of{" "}
              <span className="italic text-primary">Excellence</span>
            </span>
          </h2>

          <p
            className={`mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground transition-all duration-700 delay-200 md:text-lg ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
          >
            To be featured in LEGACY is to align your story with prestige, elegance,
            and influence. We collaborate with founders, creatives, and luxury brands to
            deliver bespoke storytelling campaigns that merge editorial artistry with
            measurable reach.
          </p>

          {/* Logo Strip */}
          <div className={`mt-16 overflow-hidden transition-all duration-1000 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <div className="flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
              <div className="flex min-w-full shrink-0 animate-marquee items-center justify-around gap-8 py-4">
                {[
                  "/images/partners/l1.png",
                  "/images/partners/l2.png",
                  "/images/partners/l3.png",
                  "/images/partners/l4.jpeg",
                  "/images/partners/l7.jpeg",
                ].map((logo, i) => (
                  <div key={i} className="relative h-16 w-48 shrink-0 transition-all duration-300 rounded-lg bg-gradient-to-b from-white/70 to-white/90 p-3 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                    <img
                      src={logo}
                      alt="Partner Logo"
                      className="h-full w-full object-contain opacity-80 transition-opacity duration-300 hover:opacity-100 mix-blend-multiply"
                    />
                  </div>
                ))}
                {/* Duplicate for seamless loop */}
                {[
                  "/images/partners/l1.png",
                  "/images/partners/l2.png",
                  "/images/partners/l3.png",
                  "/images/partners/l4.jpeg",
                  "/images/partners/l7.jpeg",
                ].map((logo, i) => (
                  <div key={`dup-${i}`} className="relative h-16 w-48 shrink-0 transition-all duration-300 rounded-lg bg-gradient-to-b from-white/70 to-white/90 p-3 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                    <img
                      src={logo}
                      alt="Partner Logo"
                      className="h-full w-full object-contain opacity-80 transition-opacity duration-300 hover:opacity-100 mix-blend-multiply"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Offerings Grid */}
          <div
            className={`mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 transition-all duration-700 delay-[400ms] ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
          >
            {offerings.map((offering, i) => (
              <div
                key={i}
                className="group flex items-center gap-4 rounded-xl bg-secondary p-5 transition-colors duration-300 hover:bg-secondary/70"
              >
                <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1" />
                <p className="text-left text-sm leading-relaxed text-foreground">
                  {offering}
                </p>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div
            className={`mt-14 flex flex-col items-center gap-4 sm:flex-row sm:justify-center transition-all duration-700 delay-[400ms] ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
          >
            <a
              href="/Legacy Brand kit Updated Colour.pdf"
              download
              className="rounded-full bg-primary px-8 py-3.5 text-xs tracking-[0.2em] uppercase text-primary-foreground transition-all duration-300 hover:bg-primary/90"
            >
              Download Media Kit
            </a>
            <a
              href="mailto:info@legacypublication.com"
              className="rounded-full border border-border px-8 py-3.5 text-xs tracking-[0.2em] uppercase text-card-foreground transition-all duration-300 hover:border-primary hover:text-primary"
            >
              Inquire About Partnerships
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
