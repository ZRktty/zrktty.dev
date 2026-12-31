import type { Metadata } from 'next'
import {
  AUTHOR_NAME,
  DEFAULT_SHARE_IMAGE_PATH,
  META_DESCRIPTION_MAX_LENGTH,
  SITE_DESCRIPTION,
  SITE_LOCALE,
  SITE_NAME,
  SITE_TITLE,
} from '@/constants/site'

interface PageMetadataInput {
  /** Path without a trailing slash, e.g. "/about". Becomes the canonical URL. */
  path: string
  /** Without the author name, which the root layout's title template appends. */
  title?: string
  description?: string
  /**
   * True for routes with their own opengraph-image file. Next.js ignores that file when
   * `openGraph.images` is set, so the default image must be left out.
   */
  hasOwnShareImage?: boolean
  /** Set for blog posts only. */
  article?: { publishedTime?: string; modifiedTime?: string }
}

/**
 * Builds the metadata every indexable page needs. Next.js replaces nested objects such as
 * `openGraph` instead of merging them, so each page has to set the shared fields again.
 */
export function buildPageMetadata({
  path,
  title,
  description = SITE_DESCRIPTION,
  hasOwnShareImage = false,
  article,
}: PageMetadataInput): Metadata {
  const shared = {
    title: title ? `${title} | ${AUTHOR_NAME}` : SITE_TITLE,
    description,
    url: path,
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    ...(!hasOwnShareImage && { images: [DEFAULT_SHARE_IMAGE_PATH] }),
  }

  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: article
      ? { ...shared, type: 'article', authors: [AUTHOR_NAME], ...article }
      : { ...shared, type: 'website' },
    twitter: { card: 'summary_large_image' },
  }
}

/** Shortens CMS text to a meta description, cutting at a word boundary. */
export function toMetaDescription(text: string | null | undefined): string | undefined {
  const clean = text?.replace(/\s+/g, ' ').trim()
  if (!clean) return undefined
  if (clean.length <= META_DESCRIPTION_MAX_LENGTH) return clean
  const cut = clean.slice(0, META_DESCRIPTION_MAX_LENGTH)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}
