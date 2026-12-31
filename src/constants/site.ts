// Site identity: single source for metadata, the sitemap, structured data and share images.

export const SITE_URL = 'https://zrktty.dev'
export const SITE_NAME = 'zrktty.dev'
export const SITE_LOCALE = 'en_US'

export const AUTHOR_NAME = 'Zoltán Rakottyai'
/** Unaccented spelling, so search engines link both forms to one person. */
export const AUTHOR_ALTERNATE_NAME = 'Zoltan Rakottyai'
export const AUTHOR_JOB_TITLE = 'Freelance Full-Stack Software Engineer'

export const SITE_TITLE = `Freelance Next.js & Node.js Engineer | ${AUTHOR_NAME}`
/** One-sentence description: shown under the homepage H1 and used as the default description. */
export const SITE_DESCRIPTION =
  'Freelance full-stack engineer (Next.js, Node.js) based in Gran Canaria, building MVPs and B2B platforms for founders.'

/** Search engines cut descriptions at roughly this length. */
export const META_DESCRIPTION_MAX_LENGTH = 155

/** Served by src/app/opengraph-image.tsx */
export const DEFAULT_SHARE_IMAGE_PATH = '/opengraph-image'
