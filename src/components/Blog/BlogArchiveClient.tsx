'use client'

import posthog from 'posthog-js'
import { useState } from 'react'
import { AnalyticsEvent } from '@/constants/analyticsEvents'
import type { BlogPost } from '@/types'
import CategoryFilter, { ALL_LABEL } from './CategoryFilter'
import PostListItem from './PostListItem'

const IBM_MONO = 'font-ibm-plex-mono'

interface Props {
  posts: BlogPost[]
  categories: Array<{ _id: string; title: string }>
}

export default function BlogArchiveClient({ posts, categories }: Props) {
  const [activeCategory, setActiveCategory] = useState(ALL_LABEL)

  const filtered =
    activeCategory === ALL_LABEL
      ? posts
      : posts.filter((p) => p.categories?.some((c) => c._id === activeCategory))

  function handleCategoryChange(cat: string) {
    setActiveCategory(cat)
    posthog.capture(AnalyticsEvent.BlogCategoryFiltered, { category: cat })
  }

  return (
    <div className="flex flex-col gap-10">
      <CategoryFilter
        categories={categories}
        active={activeCategory}
        onChange={handleCategoryChange}
      />

      <div className="flex flex-col">
        {filtered.length > 0 ? (
          filtered.map((post, i) => <PostListItem key={post._id} post={post} index={i} />)
        ) : (
          <p className={`${IBM_MONO} text-muted-foreground dark:text-ink-muted text-sm py-12`}>
            No transmissions found.
          </p>
        )}
      </div>
    </div>
  )
}
