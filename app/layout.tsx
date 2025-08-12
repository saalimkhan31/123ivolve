import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
// import {Navbar} from "@/components/navbar"
// import {Footer} from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Mohammed Al Kheyaili Advocates & Legal Consultants | Dubai Law Firm",
  description:
    "Leading law firm in Dubai providing comprehensive legal services including trademark law, real estate, family law, and commercial contracts. Expert legal consultation in UAE.",
  keywords:
    "Dubai lawyer, UAE law firm, legal services Dubai, trademark law, real estate law, family law, commercial contracts, legal consultation",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* <Navbar /> */}
        <main>{children}</main>
        {/* <Footer /> */}
      </body>
    </html>
  )
}
