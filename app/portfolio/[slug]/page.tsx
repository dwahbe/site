import { notFound } from 'next/navigation'
import { CustomMDX } from 'app/components/mdx'
import { getStories, getWorkPosts } from 'app/portfolio/utils'
import { baseUrl } from 'app/sitemap'
import ArrowIcon from 'app/components/arrow'
import AllButton from 'app/components/all-button'
import Story from 'app/components/story'

function getStory(slug: string) {
  return getStories().find((story) => story.slug === slug)
}

export async function generateStaticParams() {
  let slugs = [...getStories(), ...getWorkPosts()].map((post) => post.slug)

  return [...new Set(slugs)].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  let post = getStory(slug) ?? getWorkPosts().find((post) => post.slug === slug)
  if (!post) {
    return
  }

  let { title, summary: description } = post.metadata
  let ogImage = `${baseUrl}/og?title=${encodeURIComponent(title)}`

  return {
    title,
    description,
    alternates: {
      canonical: `/portfolio/${post.slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      url: `${baseUrl}/portfolio/${post.slug}`,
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

export default async function Blog({ params }) {
  const { slug } = await params
  let story = getStory(slug)

  if (story) {
    return <Story {...story} />
  }

  // Older work pages without a story yet (251 Visions)
  let post = getWorkPosts().find((post) => post.slug === slug)

  if (!post) {
    notFound()
  }

  return (
    <section
      className="mx-auto max-w-4xl px-5 pt-16 pb-38"
      style={{
        // @ts-expect-error custom properties
        '--accent-color': post.metadata.color,
      }}
    >
      <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
        <h1 className="title mr-auto text-4xl md:text-5xl">
          {post.metadata.title}
        </h1>
        {post.metadata.link ? (
          <a
            className={`flex items-center gap-2 rounded-full bg-(--accent-color) px-4 py-2 ${
              post.slug === 'sunrise-movement'
                ? 'text-neutral-900'
                : 'text-white'
            } transition-shadow hover:shadow-[0_0_0_1px_white,0_0_0_3px_var(--accent-color)] dark:hover:shadow-[0_0_0_1px_black,0_0_0_3px_var(--accent-color)]`}
            href={post.metadata.link}
          >
            View site <ArrowIcon />
          </a>
        ) : null}
      </div>

      <div className="mb-8 mt-2 flex items-center justify-between text-sm"></div>
      <article className="prose">
        <CustomMDX source={post.content} />
      </article>
      <AllButton />
    </section>
  )
}
