import BlogArchiveClient from '@/components/Blog/BlogArchiveClient'
import { buildPageMetadata } from '@/lib/seo'
import { client } from '@/sanity/client'
import { BLOG_CATEGORIES_QUERY, POSTS_QUERY } from '@/sanity/queries'
import type { BlogPost } from '@/types'

export const metadata = buildPageMetadata({
  path: '/blog',
  title: 'Next.js, Node.js & Sanity Notes',
  description:
    'Engineering notes on Next.js, Sanity content modelling, frontend architecture and the tools behind this site.',
})

const options = { next: { revalidate: 30 } }

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([
    client.fetch<BlogPost[]>(POSTS_QUERY, {}, options),
    client.fetch<Array<{ _id: string; title: string }>>(BLOG_CATEGORIES_QUERY, {}, options),
  ])

  return (
    <main className="container mx-auto min-h-screen max-w-6xl px-4 md:px-6 py-12 md:py-16">
      <div className="mb-12 md:mb-16">
        <h1 className="font-jetbrains-mono text-5xl md:text-7xl font-bold uppercase tracking-tight text-foreground mb-4">
          TRANSMISSIONS
        </h1>
        <p className="text-base text-muted-foreground dark:text-ink-muted max-w-xl">
          Thoughts, tutorials, and engineering deep dives from the terminal to the canvas.
        </p>
      </div>

      <BlogArchiveClient posts={posts} categories={categories ?? []} />
    </main>
  )
}
