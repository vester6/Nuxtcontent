const PER_PAGE = 100

/** Alle publicerede opskrifter, sorteret efter titel. */
export default defineEventHandler(async (event) => {
  const stories: any[] = []
  for (let page = 1; ; page++) {
    const batch = await storyblokGet<{ stories: any[] }>(event, 'stories', {
      starts_with: 'opskrifter/',
      content_type: 'opskrift',
      per_page: PER_PAGE,
      page
    })
    stories.push(...batch.stories)
    if (batch.stories.length < PER_PAGE) break
  }
  return stories.map(toRecipeTeaser).sort((a, b) => a.title.localeCompare(b.title, 'da'))
})
