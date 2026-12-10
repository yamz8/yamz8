import { ImageResponse } from 'next/og'
import { Monogram, loadFonts } from './brand/brand'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

// iOS rounds the corners itself, so draw a full square.
export default async function AppleIcon() {
  return new ImageResponse(<Monogram size={180} radius={0} />, {
    ...size,
    fonts: await loadFonts(),
  })
}
