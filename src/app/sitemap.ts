import type { MetadataRoute } from 'next'
import { NAV_ITEMS } from '@/constants'
import { SITE_URL } from '@/constants/site'
import { client } from '@/sanity/client'
import { SITEMAP_QUERY } from '@/sanity/queries'
import type { SitemapEntry } from '@/types'

const options = { next: { revalidate: 60 } }

const BASE_PATHS: Record<SitemapEntry['type'], string> = { post: '/blog', project: '/projects' }

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = await client.fetch<SitemapEntry[]>(SITEMAP_QUERY, {}, options)

  return [
    // No lastModified for static pages: there is no real modification date to give.
    ...NAV_ITEMS.map(({ href }) => ({ url: new URL(href, SITE_URL).href })),
    ...entries.map(({ type, slug, _updatedAt }) => ({
      url: `${SITE_URL}${BASE_PATHS[type]}/${slug}`,
      lastModified: _updatedAt,
    })),
  ]
}
