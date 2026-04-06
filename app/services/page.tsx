import type { Metadata } from "next"
import { ClientServicesPage } from "@/components/services/client-services-page"

export const metadata: Metadata = {
  title: "AI Services | Web Development, Automation & Custom Solutions",
  description: "Explore our premium AI services: AI-powered web development, automation systems, custom AI solutions, SaaS development, and AI orchestration. Transform your business today.",
  keywords: [
    "AI services",
    "web development",
    "AI automation",
    "custom AI",
    "SaaS development",
    "machine learning",
    "AI orchestration",
    "digital transformation services"
  ],
  openGraph: {
    title: "Premium AI Services | Zerovo Labs",
    description: "Full-stack AI solutions including web development, automation, custom AI, and SaaS platforms.",
    url: "https://zerovolabs.in/services",
    type: "website",
    images: [
      {
        url: "https://zerovolabs.in/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "https://zerovolabs.in/services",
  },
}

export default function ServicesPage() {
  return <ClientServicesPage />
}
