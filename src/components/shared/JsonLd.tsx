import type { JsonLdData } from '@/lib/structuredData'

interface JsonLdProps {
  data: JsonLdData
}

export function JsonLd({ data }: JsonLdProps) {
  // Escaping "<" stops CMS text from closing the script tag early.
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must not be HTML-escaped; "<" is escaped above
      dangerouslySetInnerHTML={{ __html: json }}
    />
  )
}
