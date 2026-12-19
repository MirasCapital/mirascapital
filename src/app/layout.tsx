import type { Metadata } from "next"
import { DM_Sans, Instrument_Serif, Josefin_Sans } from "next/font/google"
import { SmoothScroll } from "@/components/SmoothScroll"
import "./globals.css"

// Brand wordmark font ("MIRAS CAPITAL").
const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-josefin",
  display: "swap",
})

// Editorial display serif for headlines (single 400 weight by design).
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mirascapital.com"),
  title: "Miras Capital | Independent Advisory and Investment",
  description:
    "Miras Capital is an independent advisory and investment firm based in Sydney, specialising in mergers & acquisitions, capital raisings, industry roll-ups and strategic advisory services for businesses across Australia.",
  keywords: [
    "Miras Capital",
    "mergers and acquisitions",
    "M&A adviser Sydney",
    "capital raising",
    "strategic advisory",
    "independent advisory",
    "Sydney",
    "Australia",
  ],
  authors: [{ name: "Miras Capital" }],
  creator: "Miras Capital",
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: "https://www.mirascapital.com",
    title: "Miras Capital",
    description:
      "Independent advisory and investment firm based in Sydney. M&A, capital raisings, industry roll-ups and strategic advice for businesses across Australia.",
    siteName: "Miras Capital",
    images: [{ url: "/miras-cover-art.png", width: 1627, height: 670, alt: "Miras Capital cover artwork" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Miras Capital",
    description: "Sydney-based independent advice and aligned investment for Australian businesses.",
    images: ["/miras-cover-art.png"],
  },
  other: {
    "business-profile-verification": "8ET2agYB1rC-r7f2Ws5QxfY94w1_eJjAECCLpDDXIVY",
  },
}

export const viewport = {
  themeColor: "#001323",
  colorScheme: "dark" as const,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${josefin.variable} ${instrumentSerif.variable} ${dmSans.variable}`}
    >
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  )
}
