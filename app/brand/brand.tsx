import { readFile } from 'node:fs/promises'

// Shared look for the favicon, app icon and share images.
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

/** The "z8" monogram, filling a square of `size` pixels. `inverted` is black on white. */
export function Monogram({
  size,
  radius,
  inverted = false,
}: {
  size: number
  radius: number
  inverted?: boolean
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: inverted ? brand.foreground : brand.background,
        color: inverted ? brand.background : brand.foreground,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Geist',
        fontWeight: 700,
        fontSize: size * 0.52,
        letterSpacing: -size * 0.03,
        paddingBottom: size * 0.04,
      }}
    >
      z8
    </div>
  )
}
