import { ImageResponse } from 'next/og'
import { AUTHOR_NAME, SITE_NAME } from '@/constants/site'

/** Size that LinkedIn, Slack, WhatsApp and X all expect for large previews. */
export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 }

/** Longer titles drop to the smaller font size so they fit on the image. */
const LONG_TITLE_LENGTH = 50
const TITLE_FONT_SIZE = 80
const LONG_TITLE_FONT_SIZE = 60

// ImageResponse cannot read the CSS theme variables, so the dark theme is repeated here.
const COLORS = { background: '#0e0e0e', text: '#ffffff', muted: '#a3a3a3', accent: '#4ade80' }

interface ShareImageInput {
  label: string
  title: string
}

export function renderShareImage({ label, title }: ShareImageInput): ImageResponse {
  const fontSize = title.length > LONG_TITLE_LENGTH ? LONG_TITLE_FONT_SIZE : TITLE_FONT_SIZE

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 80,
        background: COLORS.background,
        color: COLORS.text,
        borderLeft: `16px solid ${COLORS.accent}`,
      }}
    >
      <div style={{ display: 'flex', fontSize: 30, color: COLORS.accent }}>{label}</div>
      <div style={{ display: 'flex', fontSize, lineHeight: 1.15 }}>{title}</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 30 }}>
        <span>{AUTHOR_NAME}</span>
        <span style={{ color: COLORS.muted }}>{SITE_NAME}</span>
      </div>
    </div>,
    SHARE_IMAGE_SIZE,
  )
}
