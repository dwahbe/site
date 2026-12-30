import Home from './components/home'
import { getStories } from './portfolio/utils'

export default function Page() {
  const stories = getStories().map(({ slug, metadata }) => ({
    slug,
    title: metadata.title,
    summary: metadata.summary,
    when: metadata.when,
    object: metadata.object,
    team: metadata.team === 'true',
  }))

  return (
    <Home
      projects={stories.filter((story) => !story.team)}
      teams={stories.filter((story) => story.team)}
    />
  )
}
