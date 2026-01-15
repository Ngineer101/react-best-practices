import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "React Best Practices | Interactive Code Visualizer",
  description: "Master React performance patterns, rendering optimizations, and modern techniques through interactive code comparisons. 45+ skills covering bundle optimization, server components, re-render prevention, and more.",
  keywords: ["React", "Next.js", "Performance", "Best Practices", "Code Examples", "Optimization"],
  openGraph: {
    title: "React Best Practices",
    description: "Interactive code visualizer for React performance patterns",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-white min-h-screen`}
      >
        {children}
      </body>
    </html>
  )
}
