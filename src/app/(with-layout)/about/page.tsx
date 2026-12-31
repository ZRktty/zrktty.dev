import { AboutHero } from '@/components/about/AboutHero'
import { Beliefs } from '@/components/about/Beliefs'
import { ContactBlock } from '@/components/about/ContactBlock'
import { OutsideWork } from '@/components/about/OutsideWork'
import { Testimonials } from '@/components/about/Testimonials'
import { Toolkit } from '@/components/about/Toolkit'
import { JsonLd } from '@/components/shared/JsonLd'
import { buildPageMetadata } from '@/lib/seo'
import { profilePageJsonLd } from '@/lib/structuredData'
import { client } from '@/sanity/client'
import { ABOUT_QUERY } from '@/sanity/queries'
import type { AboutPageData } from '@/types'

export const metadata = buildPageMetadata({
  path: '/about',
  title: 'About & How to Work With Me',
  description:
    'Full-stack engineer based in Gran Canaria, building web products since 2009. My opinions, my toolkit, and how to work with me.',
})

const options = { next: { revalidate: 60 } }

export default async function AboutPage() {
  const data = await client.fetch<AboutPageData | null>(ABOUT_QUERY, {}, options)

  return (
    <div className="min-h-screen bg-background dark:bg-ink-bg">
      <JsonLd data={profilePageJsonLd} />
      <main className="mx-auto max-w-6xl px-4 md:px-6 lg:px-8">
        {data && <AboutHero data={data} />}

        <Beliefs beliefs={data?.beliefs ?? []} />
        <Toolkit rows={data?.toolkitRows ?? []} />
        <Testimonials testimonials={data?.testimonials ?? []} />
        <OutsideWork blocks={data?.outsideBlocks ?? []} links={data?.externalLinks ?? []} />
        <ContactBlock bookingUrl={data?.bookingUrl} cvFile={data?.cvFile} />
      </main>
    </div>
  )
}
