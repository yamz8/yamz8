import Link from 'next/link'
import { formatDate, getBlogPosts } from 'app/blog/utils'

export function BlogPosts() {
  return (
    <div>
      {getBlogPosts().map((post) => (
        <Link
          key={post.slug}
          className="flex flex-col space-y-1 mb-4"
          href={`/blog/${post.slug}`}
        >
          <div className="w-full flex flex-col md:flex-row space-x-0 md:space-x-2">
            <time
              dateTime={post.metadata.publishedAt}
              className="text-neutral-600 dark:text-neutral-400 w-[100px] tabular-nums"
            >
              {formatDate(post.metadata.publishedAt)}
            </time>
            <p className="text-neutral-900 dark:text-neutral-100 tracking-tight">
              {post.metadata.title}
            </p>
          </div>
        </Link>
      ))}
    </div>
  )
}
