import { ImageResponse } from 'next/og'
import { Mark, brand, loadFonts, loadLogo } from 'app/brand/brand'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const title = url.searchParams.get('title')?.slice(0, 120) || 'yamz8'
  const subtitle = title === 'yamz8' ? 'What I cannot build, I do not understand.' : 'yamz8.com'

  const [fonts, logo] = await Promise.all([loadFonts(), loadLogo('black')])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: brand.background,
          color: brand.foreground,
          fontFamily: 'Geist',
        }}
      >
        <div style={{ display: 'flex' }}>
          <Mark size={96} logo={logo} inverted />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: title.length > 40 ? 64 : 80,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.1,
            }}
          >
            {title}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginTop: 28, fontSize: 32, color: brand.muted }}>
            <div style={{ width: 12, height: 12, borderRadius: 6, background: brand.accent, marginRight: 16 }} />
            {subtitle}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts,
    }
  )
}
