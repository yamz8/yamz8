import { readFile } from 'node:fs/promises'

// Shared look for the favicon, app icon and share images.
// The icon files themselves are app/icon.png and app/apple-icon.png.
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

/** The z8 logo as a data URL. `color` picks the white or black glyph. */
export async function loadLogo(color: 'white' | 'black') {
  const file = color === 'white' ? './z8-white.png' : './z8-black.png'
  const data = await readFile(new URL(file, import.meta.url))
  return `data:image/png;base64,${data.toString('base64')}`
}

// Glyph files are 808x538.
const logoAspect = 808 / 538

/**
 * The z8 logo on a rounded tile. `inverted` draws it black on a white tile,
 * for use on dark backgrounds. Pass the matching data URL from loadLogo().
 */
export function Mark({
  size,
  logo,
  inverted = false,
}: {
  size: number
  logo: string
  inverted?: boolean
}) {
  const width = size * 0.78
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.22,
        background: inverted ? brand.foreground : brand.background,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
      <img src={logo} width={width} height={width / logoAspect} alt="" />
    </div>
  )
}
