"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Linkedin } from "lucide-react"

const founders = [
  {
    name: "Niki Shah",
    role: "Co-Founder & Visionary",
    image: "/images/founder-niki-updated.jpg",
    bio: "Entrepreneur, visionary, and global influencer redefining image-building. With a digital ecosystem that commands 22 million monthly views, Niki brings unmatched insight into luxury branding, storytelling, and audience engagement.",
    linkedin: "https://www.linkedin.com/in/nikishahdubai/",
    objectPosition: "top",
  },
  {
    name: "Abdul Bakhrani",
    role: "Co-Founder & Creative Strategist",
    image: "/images/abdul.jpg.jpeg",
    bio: "Media innovator and creative strategist whose expertise in technology and content has transformed brands worldwide. His partnership with Niki merges creativity and credibility, forming the backbone of LEGACY’s mission: to turn presence into power.",
    linkedin: "https://www.linkedin.com/in/abdulbakhrani/",
    objectPosition: "top",
  },
]

export function Founders() {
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
      id="founders"
      ref={sectionRef}
      className="py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2
            className={`font-serif text-3xl leading-tight text-foreground transition-all duration-700 delay-100 md:text-5xl ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
          >
            <span className="text-balance">
              The Vision Behind{" "}
              <span className="italic text-primary">LEGACY</span>
            </span>
          </h2>
        </div>

        <div className={`mt-20 flex flex-wrap justify-center gap-12 transition-all duration-1000 lg:gap-16 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {founders.map((founder, i) => (
            <div
              key={founder.name}
              className="group relative flex w-full max-w-[320px] flex-col overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0A0A0A]/60 backdrop-blur-2xl transition-all duration-500 hover:border-primary/30 hover:bg-[#0A0A0A]/80"
              style={{ transitionDelay: `${300 + i * 200}ms` }}
            >
              {/* Header Image Area */}
              <div className="relative aspect-square w-full overflow-hidden">
                <div className="relative h-full w-full overflow-hidden">
                  <Image
                    src={founder.image}
                    alt={`Portrait of ${founder.name}`}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    style={{ objectPosition: founder.objectPosition || "center" }}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0A0A0A] to-transparent pointer-events-none" />
              </div>

              {/* Body Content */}
              <div className="flex flex-col p-8 pt-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex flex-col text-left">
                    <h3 className="font-serif text-2xl text-white">
                      {founder.name}
                    </h3>
                    <p className="mt-1 text-[10px] tracking-[0.2em] uppercase text-primary font-medium">
                      {founder.role}
                    </p>
                  </div>
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-8 w-8 items-center justify-center text-muted-foreground transition-all duration-300 hover:text-primary shrink-0"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>

                <div className="h-px w-full bg-white/5 my-6" />

                <p className="text-left text-sm leading-relaxed text-muted-foreground/90">
                  {founder.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p
          className={`mt-16 text-center font-serif text-xl italic text-primary transition-all duration-700 delay-700 md:text-2xl ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
        >
          Together, they don{"'"}t just tell stories — they build them into legacies.
        </p>
      </div>
    </section>
  )
}
