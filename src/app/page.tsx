import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Ethos } from "@/components/ethos"
import { MarqueeBanner } from "@/components/marquee-banner"
import { Pillars } from "@/components/pillars"
import { GlobalReach } from "@/components/global-reach"
import { Partners } from "@/components/partners"
import { Founders } from "@/components/founders"
import { IssuePreview } from "@/components/issue-preview"
import { JoinCircle } from "@/components/join-circle"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Navigation />
      <Hero />
      <MarqueeBanner />
      <Ethos />
      <Pillars />
      <GlobalReach />
      <MarqueeBanner />
      <Partners />
      <Founders />
      <IssuePreview />
      <JoinCircle />
      <Footer />
    </main>
  )
}
