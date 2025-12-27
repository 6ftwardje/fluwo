import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { SmoothScroll } from "@/components/smooth-scroll"
import { GlobalLoading } from "@/components/global-loading"
import { Suspense } from "react"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
})

export const metadata: Metadata = {
  title: "FLUWO — Done-for-you online course business",
  description: "We build your online course business. Strategy, website, funnel, content, video course, and sales — fully handled.",
  keywords: ["online course", "done-for-you", "coaching business", "course creation"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Suspense fallback={null}>
          <GlobalLoading />
        </Suspense>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}

