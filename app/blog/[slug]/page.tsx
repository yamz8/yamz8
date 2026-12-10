import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CustomMDX } from 'app/components/mdx'
import { formatDate, getBlogPosts } from 'app/blog/utils'
import { baseUrl } from 'app/sitemap'

type Props = {
  params: Promise<{ slug: string }>
}

// Only the posts returned by generateStaticParams exist; anything else is a 404.
export const dynamicParams = false

export async function generateStaticParams() {
  return getBlogPosts().map((post) => ({
    slug: post.slug,
  }))
}

function getPost(slug: string) {
  return getBlogPosts().find((post) => post.slug === slug)
}

function ogImageUrl(title: string, image?: string) {
  if (image) {
    return image.startsWith('http') ? image : `${baseUrl}${image}`
  }
  return `${baseUrl}/og?title=${encodeURIComponent(title)}`
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) {
    return {}
  }

  const {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata
  const ogImage = ogImageUrl(title, image)

  return {
    title,
    description,
    alternates: {
      canonical: `/blog/${post.slug}`,
      types: {
        'application/rss+xml': [{ url: '/rss', title: 'yamz8 blog' }],
      },
    },
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime,
      url: `${baseUrl}/blog/${post.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

export default async function Blog({ params }: Props) {
  const { slug } = await params
  const post = getPost(slug)

  if (!post) {
    notFound()
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.metadata.title,
    datePublished: post.metadata.publishedAt,
    dateModified: post.metadata.publishedAt,
    description: post.metadata.summary,
    image: ogImageUrl(post.metadata.title, post.metadata.image),
    url: `${baseUrl}/blog/${post.slug}`,
    author: {
      '@type': 'Person',
      name: 'yamz8',
    },
  }

  return (
    <section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          // Escape "<" so post content can't close the script tag.
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <h1 className="title font-semibold text-2xl tracking-tighter">
        {post.metadata.title}
      </h1>
      <div className="flex justify-between items-center mt-2 mb-8 text-sm">
        <time
          dateTime={post.metadata.publishedAt}
          className="text-sm text-neutral-600 dark:text-neutral-400"
        >
          {formatDate(post.metadata.publishedAt)}
        </time>
      </div>
      <article className="prose">
        <CustomMDX source={post.content} />
      </article>
    </section>
  )
}
