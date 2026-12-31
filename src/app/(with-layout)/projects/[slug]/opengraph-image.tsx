import { notFound } from 'next/navigation'
import { renderShareImage, SHARE_IMAGE_SIZE } from '@/lib/shareImage'
import { client } from '@/sanity/client'
import { PROJECT_QUERY } from '@/sanity/queries'
import type { Project } from '@/sanity/types'

const fetchOptions = { next: { revalidate: 60 } }

export const size = SHARE_IMAGE_SIZE
export const contentType = 'image/png'

interface Props {
  params: Promise<{ slug: string }>
}

export default async function Image({ params }: Props) {
  const { slug } = await params
  const doc = await client.fetch<Pick<Project, 'title'> | null>(
    PROJECT_QUERY,
    { slug },
    fetchOptions,
  )
  if (!doc?.title) notFound()
  return renderShareImage({ label: 'Case study', title: doc.title })
}
