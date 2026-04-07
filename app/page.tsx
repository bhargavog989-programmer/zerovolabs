import type { Metadata } from "next"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { WhoThisIsFor } from "@/components/home/who-this-is-for"
import { ServicesOverview } from "@/components/home/services-overview"
import { HowWeWork } from "@/components/home/how-we-work"
import { Testimonials } from "@/components/home/testimonials"
import { CTASection } from "@/components/home/cta-section"
import { JsonLd } from "@/components/json-ld"

export const metadata: Metadata = {
  title: "Zerovo Labs | Premium AI Solutions for Business Transformation",
  description: "Transform your business with Zerovo Labs' cutting-edge AI solutions. Expert in AI web development, automation systems, custom AI, and SaaS platforms.",
  keywords: [
    "AI solutions",
    "AI development",
    "AI automation",
    "web development",
    "SaaS development",
    "custom AI",
    "digital transformation",
    "machine learning"
  ],
  openGraph: {
    title: "Zerovo Labs | Premium AI Solutions",
    description: "Transform your business with cutting-edge AI solutions.",
    url: "https://zerovolabs.in",
    type: "website",
    images: [
      {
        url: "https://zerovolabs.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zerovo Labs - AI Solutions",
      },
    ],
  },
  alternates: {
    canonical: "https://zerovolabs.in",
  },
}

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <WhoThisIsFor />
      <ServicesOverview />
      <HowWeWork />
      <Testimonials />
      <CTASection />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://zerovolabs.in"
            }
          ]
        }}
      />
      <Footer />
    </main>
  )
}
