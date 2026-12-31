import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import './globals.css'
import { ibmPLexSans, ibmPlexMono, jetBrainsMono, spaceGrotesk } from '@/app/fonts'
import ThemeProvider from '@/components/ThemeProvider'
import { AUTHOR_NAME, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '@/constants/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${AUTHOR_NAME}` },
  description: SITE_DESCRIPTION,
  // No canonical here: child routes would inherit it and all point to the homepage.
}

// ${jetBrainsMono.className} `${ibmPLexSans.variable}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${ibmPLexSans.variable} ${ibmPlexMono.variable} ${jetBrainsMono.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <main className="min-h-screen">{children}</main>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
