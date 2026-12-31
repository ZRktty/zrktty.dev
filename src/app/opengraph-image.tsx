import { AUTHOR_NAME } from '@/constants/site'
import { renderShareImage, SHARE_IMAGE_SIZE } from '@/lib/shareImage'

export const size = SHARE_IMAGE_SIZE
export const contentType = 'image/png'
export const alt = `${AUTHOR_NAME}, freelance Next.js and Node.js engineer`

export default function Image() {
  return renderShareImage({
    label: 'Next.js · Node.js · Gran Canaria',
    title: 'Freelance full-stack engineer for MVPs and B2B platforms',
  })
}
