/** Én opskrift ud fra navnet i adressen. */
export default defineEventHandler(async (event) => {
  // Gamle links og madplaner kan have store bogstaver, fx "Omeletter"
  const name = String(getQuery(event).name ?? '').toLowerCase()
  if (!/^[a-z0-9_-]+$/.test(name)) {
    throw createError({ statusCode: 404, message: 'Opskrift ikke fundet' })
  }
  const draft = isStoryblokPreview(event)
  const { story } = await storyblokGet<{ story: any }>(event, `stories/opskrifter/${name}`, draft ? { version: 'draft', cv: Date.now() } : {})
  return toRecipe(story)
})
