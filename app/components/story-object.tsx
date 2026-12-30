import Image from 'next/image'
import { ViewTransition } from 'react'

// The shared name is what makes the object travel between the grid and its page
export default function StoryObject({
  slug,
  src,
  sizes,
  className = '',
}: {
  slug: string
  src: string
  sizes: string
  className?: string
}) {
  return (
    <ViewTransition name={`object-${slug}`}>
      <Image
        src={src}
        alt=""
        width={800}
        height={800}
        sizes={sizes}
        loading="eager"
        draggable={false}
        className={className}
      />
    </ViewTransition>
  )
}
