import { themeIds } from '@/lib/themes'
import { shellMessages } from '@/i18n/shell'
import type React from 'react'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from 'next-themes'
import { SiteAccountProvider } from '@/components/site-account'
import { Header } from '@/components/header'
import { BackToTop } from '@/components/back-to-top'
import '@/app/globals.css'
import type { Locale } from '@/lib/locale'
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

const _geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const _geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (productionHost ? `https://${productionHost}` : undefined)

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: 'Awesome Web3',
  description: 'Awesome timeline of web3 and blockchain technology evolution.',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
}

export default function SiteLayout({
  locale,
  children,
}: Readonly<{
  locale: Locale
  children: React.ReactNode
}>) {
  const copy = shellMessages[locale]
  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${_geist.variable} ${_geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          themes={themeIds}
          defaultTheme="dark"
          enableColorScheme={false}
          enableSystem={false}
          disableTransitionOnChange
        >
          <SiteAccountProvider locale={locale}>
            <Header locale={locale} />
            <a
              href="#main-content"
              className="sr-only z-[100] rounded-md bg-primary p-3 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
            >
              {copy.skipToContent}
            </a>
            <div id="main-content" tabIndex={-1}>{children}</div>
            <BackToTop locale={locale} />
          </SiteAccountProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
