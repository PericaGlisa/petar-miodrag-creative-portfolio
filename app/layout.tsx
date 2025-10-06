import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import type { Metadata } from "next"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Petar Glišović | Digital Craftsman",
  description:
    "Digital craftsman designing and developing innovative SaaS products. From pixel-perfect interfaces to rapid MVPs, creating experiences that matter.",
  metadataBase: new URL("https://petarmiodrag2.xyz"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://petarmiodrag2.xyz",
    title: "Petar Glišović | Digital Craftsman",
    description:
      "Digital craftsman designing and developing innovative SaaS products. From pixel-perfect interfaces to rapid MVPs, creating experiences that matter.",
    siteName: "Petar Glišović Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Petar Glišović - Digital Craftsman",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Petar Glišović | Digital Craftsman",
    description:
      "Digital craftsman designing and developing innovative SaaS products. From pixel-perfect interfaces to rapid MVPs, creating experiences that matter.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
