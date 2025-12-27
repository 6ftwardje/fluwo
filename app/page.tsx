import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { HeroSection } from "@/components/sections/hero"
import { WhatWeDoSection } from "@/components/sections/what-we-do"
import { ProcessSection } from "@/components/sections/process"
import { TrustSection } from "@/components/sections/trust"
import { QualificationSection } from "@/components/sections/qualification"
import { FinalCTASection } from "@/components/sections/final-cta"
import { ContactSection } from "@/components/sections/contact"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <WhatWeDoSection />
      <ProcessSection />
      <TrustSection />
      <QualificationSection />
      <FinalCTASection />
      <ContactSection />
      <Footer />
    </main>
  )
}

