import type { Metadata } from "next"
import { ClientProjectsPage } from "@/components/projects/client-projects-page"

export const metadata: Metadata = {
  title: "Case Studies & Projects | Zerovo Labs Portfolio",
  description: "Explore our successful AI projects and case studies. See how we've helped businesses transform with AI-powered web development, automation, and custom solutions.",
  keywords: ["case studies", "portfolio", "AI projects", "success stories", "client projects", "portfolio"],
  openGraph: {
    title: "Zerovo Labs Case Studies & Projects",
    description: "View our portfolio of successful AI and web development projects across multiple industries.",
    url: "https://zerovolabs.in/projects",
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
    canonical: "https://zerovolabs.in/projects",
  },
}

export default function ProjectsPage() {
  return <ClientProjectsPage />
}
