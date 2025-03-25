import styles from './layout.module.css'
import '@styles/global.css'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/react'
import { ThemeProvider } from 'next-themes'
import { Viewport } from 'next'

export const dynamic = 'force-static'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <ThemeProvider>
          <div className={styles.wrapper}>
            <main className={styles.main}>{children}</main>
          </div>
          <Analytics />
        </ThemeProvider>
        {/* {process.env.NODE_ENV === 'development' ? <VercelToolbar /> : null} */}
      </body>
    </html>
  )
}

export const metadata = {
  metadataBase: new URL('https://taylorlarson.com'),
  title: {
    template: '%s | Taylor Larson',
    default: 'Taylor Larson',
  },
  description: 'A website by Taylor Larson.',
  openGraph: {
    title: 'Taylor Larson',
    url: 'https://taylorlarson.com',
    siteName: "Taylor Larson's website",
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `https://taylorlarson.com/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Taylor Larson's site",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  twitter: {
    title: 'Taylor Larson',
    card: 'summary_large_image',
    creator: '@jamlando',
  },
  icons: {
    shortcut: 'https://taylorlarson.com/favicons/favicon.ico',
  },
  alternates: {
    types: {
      'application/rss+xml': 'https://taylorlarson.com/feed.xml',
    },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f5f5' },
    { media: '(prefers-color-scheme: dark)', color: '#000' },
  ],
}
