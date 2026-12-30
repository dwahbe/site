import Image from 'next/image'
import AllButton from './all-button'
import { CustomMDX } from './mdx'
import StoryObject from './story-object'
import type { StoryMetadata } from 'app/portfolio/utils'

function Shot({
  src,
  alt,
  width,
  height,
  small,
}: {
  src: string
  alt: string
  width: `${number}`
  height: `${number}`
  small?: string
}) {
  return (
    <figure data-small={small}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={
          small
            ? '(min-width: 600px) 560px, 100vw'
            : '(min-width: 900px) 860px, 100vw'
        }
        className="w-full rounded-[20px] ring-1 ring-black/7"
      />
    </figure>
  )
}

export default function Story({
  slug,
  metadata,
  content,
}: {
  slug: string
  metadata: StoryMetadata
  content: string
}) {
  return (
    <article className="px-5 pt-16 pb-38">
      <header className="mb-11 text-center">
        <p>{metadata.when}</p>
        <StoryObject
          slug={slug}
          src={metadata.object}
          sizes="320px"
          className="mx-auto mt-2 mb-3 w-[min(320px,70vw)]"
        />
        <h1 className="text-[44px] leading-tight text-balance">
          {metadata.title}
        </h1>
      </header>
      <div className="story">
        <CustomMDX source={content} components={{ Shot }} />
      </div>
      <AllButton />
    </article>
  )
}
