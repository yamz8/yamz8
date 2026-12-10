'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'

export default function Error({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Something went wrong
      </h1>
      <p className="mb-4">This page hit an unexpected error.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="underline decoration-neutral-400 underline-offset-2 dark:decoration-neutral-600"
      >
        Try again
      </button>
    </section>
  )
}
