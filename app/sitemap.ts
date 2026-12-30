import { getStories } from 'app/portfolio/utils'

export const baseUrl = 'https://dylanwahbe.com'

export default async function sitemap() {
  let stories = getStories().map((post) => ({
    url: `${baseUrl}/portfolio/${post.slug}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  let home = {
    url: baseUrl,
    lastModified: new Date().toISOString().split('T')[0],
  }

  let about = {
    url: `${baseUrl}/about`,
    lastModified: new Date().toISOString().split('T')[0],
  }

  return [home, about, ...stories]
}
