import Image from "next/image"
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-border bg-card px-8 py-16 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {/* Brand */}
            <div>
              <Image
                src="/images/legacy-logo-white.png"
                alt="LEGACY Magazine"
                width={120}
                height={36}
                className="h-8 w-auto"
              />
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                A luxury digital and print magazine redefining the art of influence
                through powerful storytelling, visual mastery, and purpose-driven
                presence.
              </p>
            </div>

            {/* Links */}
            <div className="flex flex-col gap-3">
              <p className="mb-2 text-xs tracking-[0.2em] uppercase text-primary">
                Quick Links
              </p>
              <a
                href="#ethos"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Our Ethos
              </a>
              <a
                href="#pillars"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                What We Cover
              </a>
              <a
                href="#partners"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Partnerships
              </a>
              <a
                href="#founders"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Founders
              </a>
              <a
                href="#join"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Join the Circle
              </a>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-3">
              <p className="mb-2 text-xs tracking-[0.2em] uppercase text-primary">
                Connect
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.legacymagazine.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  www.legacymagazine.com
                </a>


                <p className="mt-2 text-xs text-muted-foreground">
                  Advertising Enquiries:{" "}
                  <a href="mailto:info@legacypublication.com" className="text-primary hover:underline">
                    info@legacypublication.com
                  </a>
                </p>
              </div>

              {/* Social Icons */}
              <div className="mt-4 flex flex-wrap gap-4">
                <a href="https://www.instagram.com/legacymag.me/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-all duration-300 hover:text-primary hover:scale-110">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="https://www.facebook.com/share/1APxAnbuHm/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-all duration-300 hover:text-primary hover:scale-110">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="https://www.linkedin.com/company/legacy-mag-me/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-all duration-300 hover:text-primary hover:scale-110">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="https://www.youtube.com/@LegacyMag-ME" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-all duration-300 hover:text-primary hover:scale-110">
                  <Youtube className="h-5 w-5" />
                </a>
                <a href="https://x.com/legacymagme?s=21" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-all duration-300 hover:text-primary hover:scale-110">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a href="https://www.tiktok.com/@legacymag.me?_r=1&_t=ZS-93zdiX7RZVE" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-all duration-300 hover:text-primary hover:scale-110">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.525.02c1.31-.02 2.61.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.6-4.12-1.31a6.417 6.417 0 0 1-1.01-.76v9.04c-.01 2.85-1.9 5.08-4.66 5.37-2.99.2-5.72-1.93-6.05-4.82-.33-2.99 1.61-5.69 4.6-6v4.08c-1.1-1.01-3.06-.82-3.79.46-.73 1.28-.15 3.09 1.13 3.82 1.28.73 3.09.15 3.81-1.13.11-.2.15-.42.15-.65V.02z" />
                  </svg>
                </a>
                <a href="https://www.threads.com/@legacymag.me?igshid=NTc4MTIwNjQ2YQ==" target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-all duration-300 hover:text-primary hover:scale-110">
                  {/* Official Threads Logo */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4.5-4h-1.55c-.53-2.12-2.3-3.7-4.45-3.95V2.5A2.5 2.5 0 0 0 12 0a2.5 2.5 0 0 0-2.5 2.5v1.55C7.35 4.3 5.58 5.88 5.05 8H3.5a2.5 2.5 0 0 0 0 5h1.55c.53 2.12 2.3 3.7 4.45 3.95v1.55A2.5 2.5 0 0 0 12 21a2.5 2.5 0 0 0 2.5-2.5v-1.55c2.15-.25 3.92-1.83 4.45-3.95H20.5a2.5 2.5 0 0 0 0-5Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} LEGACY Magazine. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground">
              Built for legacy. Build by <a href="https://digicomm.ae/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline transition-colors">Digicomm</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
