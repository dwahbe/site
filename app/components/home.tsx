'use client'

import Link from 'next/link'
import { useState, type ReactNode } from 'react'
import StoryObject from './story-object'

export type HomeStory = {
  slug: string
  title: string
  summary: string
  when: string
  object: string
}

const hoverLift =
  'transition-transform duration-300 ease-[cubic-bezier(.2,.9,.3,1.3)] motion-reduce:transition-none'

export default function Home({
  projects,
  teams,
}: {
  projects: HomeStory[]
  teams: HomeStory[]
}) {
  const [active, setActive] = useState<HomeStory | null>(null)
  // Temporary: compares two ways of showing teams. Keep one and delete the other.
  const [option, setOption] = useState<'A' | 'B'>('A')

  return (
    <>
      <OptionSwitch option={option} onChange={setOption} />
      <section
        className={`grid grid-rows-[1fr_auto] justify-items-center px-4 pt-19 md:px-5 md:pt-[4vh] ${
          option === 'A' ? 'min-h-svh pb-7 md:pb-[5vh]' : 'min-h-[88svh]'
        }`}
      >
        <nav
          aria-label="Projects"
          onPointerLeave={() => setActive(null)}
          className="flex w-[calc(2*var(--size)+var(--gap)+1px)] flex-wrap content-center justify-center gap-x-(--gap) gap-y-[2svh] self-center [--gap:12vw] [--size:min(36vw,15svh)] md:w-[calc(4*var(--size)+3*var(--gap)+1px)] md:gap-y-[clamp(12px,3.5vh,40px)] md:[--gap:clamp(20px,4vw,64px)] md:[--size:clamp(110px,min(18vw,27vh),236px)]"
        >
          {projects.map((story) => (
            <Link
              key={story.slug}
              href={`/portfolio/${story.slug}`}
              aria-label={story.title}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setActive(story)
              }}
              onFocus={(event) => {
                if (event.target.matches(':focus-visible')) setActive(story)
              }}
              onBlur={() => setActive(null)}
              className="group aspect-square w-(--size)"
            >
              <StoryObject
                slug={story.slug}
                src={story.object}
                sizes="(min-width: 768px) 236px, 36vw"
                className={`size-full group-hover:-translate-y-1.5 group-hover:scale-110 ${hoverLift}`}
              />
            </Link>
          ))}
        </nav>

        <div
          key={active?.slug ?? option}
          className="caption w-full max-w-[600px] pt-4 text-center text-balance md:h-44 md:pt-0"
        >
          {active ? (
            <>
              <h2 className="m-0 mb-2.5 font-serif text-4xl font-normal">
                {active.title}
              </h2>
              <p>{active.summary}</p>
            </>
          ) : (
            <>
              <h1 className="mb-2.5 text-4xl">
                <Link
                  href="/about"
                  className="underline-offset-4 hover:underline hover:decoration-1"
                >
                  Dylan Wahbe
                </Link>
              </h1>
              <p>
                My work sits at the intersection of design, communications, and
                climate. I'm currently an{' '}
                {option === 'A' ? (
                  <>
                    <StoryLink slug="on-purpose">On Purpose</StoryLink>{' '}
                    Associate. I've also been a part of{' '}
                    <StoryLink slug="ccn">Campus Climate Network</StoryLink>,{' '}
                    <StoryLink slug="hackclub">Hack Club</StoryLink>, and{' '}
                    <StoryLink slug="sunrise-movement">
                      Sunrise Movement NYU
                    </StoryLink>
                    .
                  </>
                ) : (
                  'On Purpose Associate.'
                )}
              </p>
            </>
          )}
        </div>
      </section>

      {option === 'B' ? <Teams teams={teams} /> : null}
    </>
  )
}

function StoryLink({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <Link
      href={`/portfolio/${slug}`}
      className="underline underline-offset-3 hover:decoration-2"
    >
      {children}
    </Link>
  )
}

function Teams({ teams }: { teams: HomeStory[] }) {
  return (
    <section className="px-5 pt-14 pb-28 text-center md:pt-8">
      <h2 className="m-0 mb-9 font-serif text-4xl font-normal">
        Teams I've been a part of
      </h2>
      <div className="mx-auto grid max-w-[980px] grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-4">
        {teams.map((team) => (
          <Link
            key={team.slug}
            href={`/portfolio/${team.slug}`}
            className="group leading-snug"
          >
            <StoryObject
              slug={team.slug}
              src={team.object}
              sizes="150px"
              className={`mx-auto mb-2.5 w-37.5 group-hover:-translate-y-1.5 group-hover:scale-105 ${hoverLift}`}
            />
            <span className="block font-medium">{team.title}</span>
            <span className="text-neutral-500">{team.when}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}

function OptionSwitch({
  option,
  onChange,
}: {
  option: 'A' | 'B'
  onChange: (option: 'A' | 'B') => void
}) {
  return (
    <div
      role="group"
      aria-label="Compare options"
      className="fixed top-4 right-4 z-10 flex rounded-full bg-neutral-100 p-1"
    >
      {(['A', 'B'] as const).map((key) => (
        <button
          key={key}
          type="button"
          aria-pressed={option === key}
          onClick={() => onChange(key)}
          className="h-11 rounded-full px-4.5 text-base font-medium text-neutral-600 aria-pressed:bg-white aria-pressed:text-neutral-900 aria-pressed:shadow-sm"
        >
          Option {key}
        </button>
      ))}
    </div>
  )
}
