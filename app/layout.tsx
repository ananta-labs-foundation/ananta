import './global.css'
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import {
  baseUrl,
  defaultShareImagePath,
  defaultShareImageSize,
  siteDescription,
  siteName,
} from './site'

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  icons: {
    icon: defaultShareImagePath,
    shortcut: defaultShareImagePath,
    apple: defaultShareImagePath,
  },
  openGraph: {
    title: siteName,
    description: siteDescription,
    url: baseUrl,
    siteName,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: defaultShareImagePath,
        width: defaultShareImageSize.width,
        height: defaultShareImageSize.height,
        alt: siteName,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: siteDescription,
    images: [defaultShareImagePath],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const cx = (...classes) => classes.filter(Boolean).join(' ')

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={cx(
        'text-black bg-white dark:text-white dark:bg-black',
        GeistSans.variable,
        GeistMono.variable
      )}
    >
      <body className="antialiased min-h-dvh flex min-w-0 flex-col px-4">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
