/** Oversætter en opskrift fra Storyblok til det format, siderne bruger. */
export const STANDARDBILLEDE = '/almaskoekken.png'

const lines = (text: unknown) =>
  String(text ?? '').split('\n').map((line) => line.trim()).filter(Boolean)

/** En linje, der slutter med kolon, er en overskrift, fx "Tilbehør:". */
export const isIngredientHeading = (line: string) => line.endsWith(':')

function imageUrl(asset: any, size: string) {
  const url: string = asset?.filename || ''
  if (!url) return STANDARDBILLEDE
  // Storyblok skalerer selv billedet, så store uploads ikke gør siden langsom
  return /\.(jpe?g|png|webp|avif)$/i.test(url) ? `${url}/m/${size}` : url
}

/** Mærker, som Storybloks editor bruger til klik. Findes kun på kladder. */
function editableAttributes(comment?: string) {
  const json = comment?.match(/^<!--#storyblok#(.+)-->$/)?.[1]
  if (!json) return undefined
  const block = JSON.parse(json)
  return { 'data-blok-c': json, 'data-blok-uid': `${block.id}-${block.uid}` }
}

export function toRecipeTeaser(story: any) {
  const c = story.content
  return {
    title: story.name,
    description: c.beskrivelse || '',
    slug: `/opskrifter/${story.slug}`,
    image: imageUrl(c.billede, '800x600/smart'),
    time: Number(c.tid) || 30,
    difficulty: c.svaerhedsgrad || 'Nem',
    servings: Number(c.personer) || 4,
    categories: c.kategorier || []
  }
}

export function toRecipe(story: any) {
  const c = story.content
  const ingredients = lines(c.ingredienser)
  const instructions = lines(c.fremgangsmaade)
  return {
    ...toRecipeTeaser(story),
    _path: `/opskrifter/${story.slug}`,
    image: imageUrl(c.billede, '1600x0'),
    ingredients,
    instructions,
    tips: lines(c.tips),
    editable: editableAttributes(c._editable),
    // Madplanens indkøbsliste læser ingredienserne herfra
    body: [
      '## Ingredienser',
      ...ingredients.filter((line) => !isIngredientHeading(line)).map((line) => `- ${line}`),
      '## Fremgangsmåde',
      ...instructions.map((line, i) => `${i + 1}. ${line}`)
    ].join('\n')
  }
}
