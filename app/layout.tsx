import './globals.css'
import './site.css'
import React from 'react'
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Nav from '@/components/site/Nav'
import SiteFooter from '@/components/site/SiteFooter'
import Worm from '@/components/site/Worm'

const sans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--f-sans' })
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--f-mono' })
const serif = IBM_Plex_Serif({ subsets: ['latin'], weight: ['400'], style: ['italic'], variable: '--f-serif' })

export const metadata = {
  title: 'Ben Probert',
  description: 'Ben Probert, Computer Science student at the University of Guelph. AI agents, full-stack apps and games.',
  keywords: 'Benjamin Probert, Ben Probert, Computer Science, University of Guelph, Portfolio, Developer',
  authors: [{ name: 'Benjamin Probert' }],
  openGraph: {
    title: 'Ben Probert',
    description: 'Computer Science student at the University of Guelph. AI agents, full-stack apps and games.',
    type: 'website',
  },
}

export const viewport = { themeColor: '#0b0c14', colorScheme: 'dark' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <Worm />
        <Nav />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  )
}
