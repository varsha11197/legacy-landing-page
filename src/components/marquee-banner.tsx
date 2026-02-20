export function MarqueeBanner() {
  const items = [
    "Luxury Magazine Dubai",
    "Image Building",
    "Brand Storytelling",
    "Global Lifestyle",
    "Visionary Leaders",
    "Luxury Branding",
    "Generational Wealth",
    "Luxury PR",
  ]

  const repeated = [...items, ...items]

  return (
    <div className="overflow-hidden border-y border-border bg-card/40 py-4">
      <div className="flex animate-marquee whitespace-nowrap">
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="px-8 text-xs tracking-[0.3em] uppercase text-muted-foreground">
              {item}
            </span>
            <span className="text-primary/60" aria-hidden="true">
              &#x2726;
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
