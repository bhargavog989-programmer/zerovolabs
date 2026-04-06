import type { Metadata } from "next"
import { ClientContactPage } from "@/components/contact/client-contact-page"

export const metadata: Metadata = {
  title: "Contact Zerovo Labs | Get in Touch for AI Solutions",
  description: "Ready to transform your business with AI? Contact Zerovo Labs today. We respond within 24 hours. Let's discuss your project and goals.",
  keywords: ["contact us", "AI consulting", "project inquiry", "business transformation", "AI solutions contact"],
  openGraph: {
    title: "Contact Zerovo Labs | AI Solutions Inquiry",
    description: "Get in touch with our team to discuss your AI and digital transformation needs.",
    url: "https://zerovolabs.in/contact",
    type: "website",
  },
  alternates: {
    canonical: "https://zerovolabs.in/contact",
  },
}

export default function ContactPage() {
  return <ClientContactPage />
}
