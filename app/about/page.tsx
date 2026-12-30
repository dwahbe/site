import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Portrait from '../dylan.jpeg'
import AllButton from '../components/all-button'

export const metadata: Metadata = {
  title: 'About',
  alternates: { canonical: '/about' },
}

export default function About() {
  return (
    <article className="px-5 pt-16 pb-38">
      <header className="mb-11 text-center">
        <Image
          src={Portrait}
          alt="Portrait of Dylan Wahbe"
          placeholder="blur"
          sizes="260px"
          className="mx-auto mb-7 aspect-4/5 w-[min(260px,60vw)] rounded-[28px] object-cover object-[50%_45%]"
        />
        <h1 className="text-[44px] leading-tight">Dylan Wahbe</h1>
      </header>
      <div className="story">
        <p>
          I'm Dylan (he/him), a product designer and communicator from Seattle.
          Today, I live in London, where I'm an{' '}
          <Link href="/portfolio/on-purpose">On Purpose</Link> Associate with
          placements at Change Please and Bridges Impact Foundation. I'm also a
          Key Advisor at{' '}
          <Link href="/portfolio/ccn">Campus Climate Network</Link>, where we
          train and organize the next generation of climate leaders. As an
          independent designer & developer, I build the educational tools I want
          to see in the world: from a{' '}
          <Link href="/portfolio/climate-river">climate news aggregator</Link>{' '}
          inspired by Techmeme, a{' '}
          <Link href="/portfolio/seattle-atlas">map of Seattle</Link> that
          demystifies zoning and transit policy, and a{' '}
          <Link href="/portfolio/serial-notes">meeting transcription app</Link>{' '}
          that is private and runs on device.
        </p>
        <p>
          Before London, I worked at Hack&nbsp;Club's fiscal sponsorship program
          as a product manager and account manager, helping young organizers and
          founders launch nonprofits, then spent the latter half of 2025 in
          Mexico City studying at Universidad Nacional Autónoma de México
          (UNAM). I care about creating tools that enrich people's lives and
          support communities working toward justice.
        </p>
        <p>
          I got into politics in high school—joining protests, volunteering on
          congressional campaigns, and reading lots of political texts. At NYU,
          I studied Media, Culture, and Communications with a focus on political
          messaging, and co-founded the university's Sunrise Movement chapter.
          With my fellow organizers, we successfully campaigned for NYU to
          divest its $5+ billion endowment from the fossil fuel industry.
        </p>
      </div>
      <AllButton />
    </article>
  )
}
