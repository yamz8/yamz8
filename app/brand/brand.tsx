import { readFile } from 'node:fs/promises'

// Shared look for the favicon, app icon and share images.
// The icon files themselves are app/icon.svg and app/apple-icon.png.
export const brand = {
  background: '#000000',
  foreground: '#ffffff',
  muted: '#a3a3a3',
  accent: '#47a3f3',
}

export async function loadFonts() {
  const [bold, regular] = await Promise.all([
    readFile(new URL('./Geist-Bold.ttf', import.meta.url)),
    readFile(new URL('./Geist-Regular.ttf', import.meta.url)),
  ])
  return [
    { name: 'Geist', data: bold, weight: 700 as const, style: 'normal' as const },
    { name: 'Geist', data: regular, weight: 400 as const, style: 'normal' as const },
  ]
}

/**
 * The z8 mark: a Z whose opposite diagonal (in the accent color) closes it
 * into an hourglass, two stacked triangles that read as an 8.
 * `inverted` draws it on a white tile for use on dark backgrounds.
 */
export function Mark({ size, inverted = false }: { size: number; inverted?: boolean }) {
  const tile = inverted ? brand.foreground : brand.background
  const ink = inverted ? brand.background : brand.foreground
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <rect width="64" height="64" rx="14" fill={tile} />
      <path d="M19 18 L45 46" stroke={brand.accent} strokeWidth="7" strokeLinecap="round" />
      <path
        d="M19 18 H45 L19 46 H45"
        fill="none"
        stroke={ink}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
