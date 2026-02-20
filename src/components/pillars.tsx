"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const pillars = [
  {
    title: "People & Profiles",
    description:
      "In-depth portraits revealing the journeys and values behind influential figures.",
    image: "/images/people.jpg",
    href: "https://magazine1.digicomm.online/category/people/",
  },
  {
    title: "Education & Leadership",
    description:
      "Strategy, mentorship, and insight from those shaping tomorrow's decisions.",
    image: "/images/leader.jpg",
    href: "https://magazine1.digicomm.online/category/education/",
  },
  {
    title: "Style & Lifestyle",
    description:
      "How fashion, presentation, and taste become languages of identity.",
    image: "/images/lifestyle.jpg",
    href: "https://magazine1.digicomm.online/category/lifestyle/",
  },
  {
    title: "Health & Wellness",
    description:
      "Refined rituals and holistic approaches to high-performance living.",
    image: "/images/well.jpg",
    href: "https://magazine1.digicomm.online/category/health/",
  },
  {
    title: "Technology & Innovation",
    description:
      "The tools and ideas driving cultural and business transformation.",
    image: "/images/technology.jpg",
    href: "https://magazine1.digicomm.online/category/technology/",
  },
  {
    title: "Travel & Exploration",
    description:
      "Curated journeys that expand horizons and elevate experience.",
    image: "/images/travel.jpg",
    href: "https://magazine1.digicomm.online/category/travel/",
  },
  {
    title: "Food & Nutrition",
    description: "Modern gastronomy meets heritage and health.",
    image: "/images/food.jpg",
    href: "https://magazine1.digicomm.online/category/food/",
  },
  {
    title: "Events & Trends",
    description:
      "Luxury moments and cultural shifts shaping the narrative of influence.",
    image: "/images/events.jpg",
    href: "https://magazine1.digicomm.online/category/events/",
  },
]

export function Pillars() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number | null>(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="pillars"
      ref={sectionRef}
      className="py-20 lg:py-24 bg-background"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2
            className={`font-serif text-3xl leading-tight text-foreground transition-all duration-700 delay-100 md:text-5xl ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
          >
            <span className="text-balance">
              The Pillars of <span className="italic text-primary">LEGACY</span>
            </span>
          </h2>
          <p
            className={`mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground transition-all duration-700 delay-200 ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
          >
            Our editorial calendar celebrates the worlds where legacy is built through but not limited to ideas, aesthetics, leadership, and lifestyle.
          </p>
        </div>

        <div className={`mt-20 flex flex-col lg:flex-row h-[800px] lg:h-[600px] gap-2 lg:gap-3 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {pillars.map((pillar, i) => (
            <div
              key={pillar.title}
              onClick={() => setActiveIndex(i)}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] 
                ${activeIndex === i ? "flex-[4] lg:flex-[3]" : "flex-1 lg:flex-1"}
                ${visible ? "opacity-100" : "opacity-0"}
              `}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <Image
                src={pillar.image}
                alt={pillar.title}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className={`object-cover transition-transform duration-1000 ${activeIndex === i ? "scale-105" : "scale-110 group-hover:scale-105"}`}
              />

              {/* Overlays */}
              <div className={`absolute inset-0 bg-black/40 transition-opacity duration-500 ${activeIndex === i ? "opacity-60" : "opacity-40 group-hover:opacity-30"}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

              {/* Content Container */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 lg:p-6">
                <div
                  className={`relative z-10 p-6 transition-all duration-700 ease-out
                    ${activeIndex === i
                      ? "bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 translate-y-0 opacity-100 scale-100"
                      : "bg-transparent translate-y-4 opacity-0 scale-95"
                    }`}
                >
                  <h3 className={`font-serif text-primary transition-all duration-500 scale-100 ${activeIndex === i ? "text-xl md:text-2xl mb-3" : "text-base mb-0"}`}>
                    {pillar.title}
                  </h3>

                  <div className={`overflow-hidden transition-all duration-700 ${activeIndex === i ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"}`}>
                    <p className="text-sm leading-relaxed text-ivory/90 max-w-md">
                      {pillar.description}
                    </p>
                    <a
                      href={pillar.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center text-xs tracking-[0.2em] uppercase text-primary hover:text-white transition-colors duration-300"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Read Articles
                      <span className="ml-2">→</span>
                    </a>
                  </div>
                </div>

                {/* Vertical title for non-active items */}
                <div
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap transition-all duration-500 pointer-events-none
                    ${activeIndex === i ? "opacity-0 scale-90" : "opacity-100 rotate-90 scale-100 lg:rotate-90"}
                  `}
                >
                  <span className="font-serif text-sm lg:text-base tracking-widest text-ivory/80 uppercase">
                    {pillar.title}
                  </span>
                </div>
              </div>

              {/* Interaction Hint */}
              {activeIndex !== i && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
