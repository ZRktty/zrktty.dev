import { ContactSheetProvider } from '@/components/contact'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { MobileNavProvider } from '@/components/mobile-nav'
import { JsonLd } from '@/components/shared/JsonLd'
import { siteJsonLd } from '@/lib/structuredData'
import { client } from '@/sanity/client'
import { AVAILABILITY_QUERY } from '@/sanity/queries'

// ${jetBrainsMono.className} `${ibmPLexSans.variable}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const data = await client.fetch<{
    availability: string | null
    socialLinks?: Array<{ platform: string; url: string }>
  }>(AVAILABILITY_QUERY, {}, { next: { revalidate: 86400 } })

  return (
    <MobileNavProvider>
      <ContactSheetProvider>
        <JsonLd data={siteJsonLd} />
        <Header availability={data?.availability ?? null} />
        <div className="relative z-10 bg-background pt-14 px-4 md:px-8">{children}</div>
        <Footer links={data?.socialLinks} />
      </ContactSheetProvider>
    </MobileNavProvider>
  )
}
