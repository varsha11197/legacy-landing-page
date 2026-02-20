"use client"

import { useEffect, useRef, useState } from "react"

export function JoinCircle() {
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
      id="join"
      ref={sectionRef}
      className="relative py-20 lg:py-24"
    >
      {/* Decorative top line */}
      <div className="absolute left-1/2 top-0 h-24 w-px bg-gradient-to-b from-primary/40 to-transparent" />

      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2
          className={`font-serif text-3xl leading-tight text-foreground transition-all duration-700 delay-100 md:text-5xl ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
        >
          <span className="text-balance">
            Be First to <span className="italic text-primary">Experience</span>
          </span>
        </h2>

        <p
          className={`mx-auto mt-6 max-w-md text-base leading-relaxed text-muted-foreground transition-all duration-700 delay-200 ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
        >
          Every issue, event, and exclusive release. Join a community of visionaries
          shaping tomorrow{"'"}s narrative.
        </p>

        {/* Form */}
        <form
          action="mailto:info@legacypublication.com"
          method="post"
          encType="text/plain"
          className={`mx-auto mt-12 max-w-lg transition-all duration-700 delay-300 ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
        >
          <div className="flex flex-col gap-4">
            <input
              type="text"
              name="Name"
              placeholder="Your Name"
              className="rounded-xl border border-border bg-secondary px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors duration-300 focus:border-primary focus:outline-none"
              aria-label="Your name"
              required
            />
            <input
              type="email"
              name="Email"
              placeholder="Your Email"
              className="rounded-xl border border-border bg-secondary px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors duration-300 focus:border-primary focus:outline-none"
              aria-label="Your email"
              required
            />
            <button
              type="submit"
              className="rounded-full bg-primary px-8 py-3.5 text-xs tracking-[0.2em] uppercase text-primary-foreground transition-all duration-300 hover:bg-primary/90"
            >
              Join the Circle
            </button>
          </div>
        </form>

        <p
          className={`mt-8 text-xs tracking-[0.15em] text-muted-foreground transition-all duration-700 delay-[400ms] ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
        >
          Private access. No noise — only legacy.
        </p>
      </div>
    </section>
  )
}
