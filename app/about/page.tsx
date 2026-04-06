import type { Metadata } from "next"
import { ClientAboutPage } from "@/components/about/client-about-page"

export const metadata: Metadata = {
  title: "About Zerovo Labs | AI Innovation & Digital Excellence",
  description: "Learn about Zerovo Labs - a team of engineers pioneering AI-powered solutions. Founded in 2025, we've delivered 50+ successful projects combining innovation with business impact.",
  keywords: ["about us", "AI company", "digital agency", "tech innovation", "AI solutions provider", "India"],
  openGraph: {
    title: "About Zerovo Labs | AI Innovation & Digital Excellence",
    description: "Discover how Zerovo Labs is transforming businesses with cutting-edge AI solutions since 2025.",
    url: "https://zerovolabs.in/about",
    type: "website",
    images: [
      {
        url: "https://zerovolabs.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "About Zerovo Labs",
      },
    ],
  },
  alternates: {
    canonical: "https://zerovolabs.in/about",
  },
}

export default function AboutPage() {
  return <ClientAboutPage />
}
