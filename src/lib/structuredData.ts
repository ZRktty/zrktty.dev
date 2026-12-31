import {
  AUTHOR_ALTERNATE_NAME,
  AUTHOR_JOB_TITLE,
  AUTHOR_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from '@/constants/site'
import socialLinks from '@/data/socialLinks.json'

const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`
const SCHEMA_CONTEXT = 'https://schema.org'

export type JsonLdData = Record<string, unknown>

/** Who the site is about and the site itself. Rendered once, in the site layout. */
export const siteJsonLd: JsonLdData = {
  '@context': SCHEMA_CONTEXT,
  '@graph': [
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: AUTHOR_NAME,
      alternateName: AUTHOR_ALTERNATE_NAME,
      jobTitle: AUTHOR_JOB_TITLE,
      description: SITE_DESCRIPTION,
      url: SITE_URL,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Las Palmas de Gran Canaria',
        addressCountry: 'ES',
      },
      knowsAbout: [
        'Next.js',
        'React',
        'TypeScript',
        'Node.js',
        'NestJS',
        'PostgreSQL',
        'Sanity CMS',
      ],
      sameAs: socialLinks.map(({ url }) => url),
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { '@id': PERSON_ID },
    },
  ],
}

export const profilePageJsonLd: JsonLdData = {
  '@context': SCHEMA_CONTEXT,
  '@type': 'ProfilePage',
  url: `${SITE_URL}/about`,
  isPartOf: { '@id': WEBSITE_ID },
  mainEntity: { '@id': PERSON_ID },
}

interface BlogPostingInput {
  slug: string
  title: string
  description?: string
  publishedAt: string | null
  updatedAt: string
}

export function buildBlogPostingJsonLd({
  slug,
  title,
  description,
  publishedAt,
  updatedAt,
}: BlogPostingInput): JsonLdData {
  const url = `${SITE_URL}/blog/${slug}`
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'BlogPosting',
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    datePublished: publishedAt ?? undefined,
    dateModified: updatedAt,
    author: { '@type': 'Person', '@id': PERSON_ID, name: AUTHOR_NAME, url: SITE_URL },
    isPartOf: { '@id': WEBSITE_ID },
  }
}
