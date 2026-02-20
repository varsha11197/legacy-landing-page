"use client"

import { useEffect, useRef, useState } from "react"
import { Globe } from "./globe"

const stats = [
  { value: "22M+", label: "Monthly Views" },
  { value: "20K+", label: "Print Readers" },
  { value: "4+", label: "Continents" },
  { value: "50+", label: "Global Partners" },
]

export function GlobalReach() {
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
      id="global"
      ref={sectionRef}
      className="relative py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
          {/* Image */}
          <div
            className={`relative mx-auto aspect-square w-full max-w-[550px] overflow-hidden transition-all duration-1000 ${visible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
              }`}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-full w-full lg:h-[140%] lg:w-[140%] lg:-translate-y-24 xl:-translate-y-36">
                <Globe />
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <h2
              className={`font-serif text-3xl leading-tight text-foreground transition-all duration-700 delay-100 md:text-4xl lg:text-5xl ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
            >
              <span className="text-balance">
                From Dubai to London,{" "}
                <span className="italic text-primary">Nairobi to New York</span>
              </span>
            </h2>

            <p
              className={`mt-6 text-base leading-relaxed text-muted-foreground transition-all duration-700 delay-200 md:text-lg ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
            >
              LEGACY connects with an international audience that values purpose,
              beauty, and progress. Partnering with{" "}
              <a
                href="https://www.instagram.com/nikishahdubai/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                @NikiShahDubai
              </a>
              , our ecosystem reaches over 22 million monthly views.
            </p>

            <p
              className={`mt-4 text-sm leading-relaxed text-muted-foreground transition-all duration-700 delay-300 ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
            >
              Our print and digital editions circulate in luxury hotels, private
              institutions, hospitals, schools, and executive lounges worldwide.
            </p>

            <p
              className={`mt-6 font-serif text-lg italic text-primary transition-all duration-700 delay-[400ms] ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
            >
              LEGACY travels where influence lives.
            </p>

            {/* Stats */}
            <div
              className={`mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 transition-all duration-700 delay-500 ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
            >
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-border bg-card p-4 text-center lg:text-left">
                  <p className="font-serif text-2xl text-primary md:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[11px] tracking-[0.15em] uppercase text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
