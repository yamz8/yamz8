'use client' // Error boundaries must be Client Components

// Replaces the root layout when it fails, so it must render <html> and <body>
// and can't rely on global.css.
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: 'system-ui, sans-serif',
          maxWidth: '36rem',
          margin: '4rem auto',
          padding: '0 1rem',
        }}
      >
        <h1>Something went wrong</h1>
        <p>The site hit an unexpected error.</p>
        <button type="button" onClick={() => retry()}>
          Try again
        </button>
      </body>
    </html>
  )
}
