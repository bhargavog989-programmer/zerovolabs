import type React from "react"
import type { Metadata, Viewport } from "next"
import { Outfit } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { ScrollToTop } from "@/components/scroll-to-top"
import Script from "next/script"
import { JsonLd } from "@/components/json-ld"
import "./globals.css"

const _outfit = Outfit({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-outfit",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
}

export const metadata: Metadata = {
  title: "Zerovo Labs | Premium AI Solutions for Business Automation & Web Development",
  description:
    "Zerovo Labs delivers cutting-edge AI solutions including web development, automation systems, custom AI, and SaaS platforms. Transform your business with intelligent technology. Based in India.",
  keywords: [
    "AI solutions",
    "AI web development",
    "AI automation",
    "custom AI",
    "SaaS development",
    "artificial intelligence",
    "machine learning",
    "digital transformation",
    "AI agency",
    "India"
  ],
  generator: "Next.js",
  icons: {
    icon: [
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  verification: {
    google: "YOUR_GOOGLE_VERIFICATION_CODE",
  },
  openGraph: {
    type: "website",
    url: "https://zerovolabs.in",
    title: "Zerovo Labs | Premium AI Solutions for Business Transformation",
    description: "AI-powered web development, automation systems, custom AI solutions, and SaaS platforms to transform your business.",
    siteName: "Zerovo Labs",
    images: [
      {
        url: "https://zerovolabs.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zerovo Labs - AI Solutions",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@zerovolabs",
    creator: "@zerovolabs",
    title: "Zerovo Labs | Premium AI Solutions",
    description: "Transform your business with cutting-edge AI solutions and development services.",
    images: ["https://zerovolabs.in/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
    "max-video-preview": -1,
    nocache: false,
  },
  alternates: {
    canonical: "https://zerovolabs.in",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${_outfit.variable} scroll-smooth bg-background text-foreground`}>
      <head>
        {/* Preconnect to external resources for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://zerovolabs.in" />
        
        {/* Additional meta tags for SEO */}
        <meta charSet="utf-8" />
        <meta httpEquiv="x-ua-compatible" content="ie=edge" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="format-detection" content="telephone=no" />
        
        {/* Microsoft Clarity */}
        <Script id="clarity-script" strategy="afterInteractive">
          {`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "v0vp9ezv96");
          `}
        </Script>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://zerovolabs.in",
            "name": "Zerovo Labs",
            "url": "https://zerovolabs.in",
            "logo": "https://zerovolabs.in/favicon.svg",
            "description": "Premium AI-Powered Digital Solutions specializing in AI web development, automation systems, custom AI solutions, and SaaS development.",
            "sameAs": [
              "https://twitter.com/zerovolabs",
              "https://linkedin.com/company/zerovolabs"
            ],
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+91-your-phone",
              "contactType": "Sales"
            },
            "areaServed": "IN",
            "priceRange": "$$"
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Zerovo Labs",
            "image": "https://zerovolabs.in/favicon.svg",
            "@id": "https://zerovolabs.in",
            "url": "https://zerovolabs.in",
            "telephone": "",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Remote / Online",
              "addressLocality": "Digital State",
              "addressCountry": "IN"
            },
            "openingHoursSpecification": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday"
              ],
              "opens": "09:00",
              "closes": "18:00"
            }
          }}
        />
      </head>

      <body className="bg-background text-foreground font-sans antialiased">
        <ScrollToTop />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
