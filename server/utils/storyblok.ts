import { createHash, timingSafeEqual } from 'node:crypto'
import type { H3Event } from 'h3'

const API = 'https://api.storyblok.com/v2/cdn'
const RETRIES = 3
const PREVIEW_SECONDS = 4 * 60 * 60

/** Henter fra Storyblok. Nøglen bliver på serveren og skrives aldrig i loggen. */
export async function storyblokGet<T>(event: H3Event, path: string, query: Record<string, any> = {}) {
  const token = useRuntimeConfig(event).storyblokToken
  if (!token) {
    console.error('Storyblok: NUXT_STORYBLOK_TOKEN mangler')
    throw createError({ statusCode: 503, message: 'Opskrifterne kan ikke hentes lige nu.' })
  }
  try {
    return await $fetch<T>(`${API}/${path}`, {
      query: { version: 'published', ...query, token },
      // Storyblok svarer 429 ved mange opslag på én gang. Vent lidt længere for hvert forsøg
      retry: RETRIES,
      retryStatusCodes: [429, 500, 502, 503, 504],
      retryDelay: ({ options }) => 300 * 2 ** (RETRIES - Number(options.retry))
    })
  } catch (error: any) {
    if (error?.statusCode === 404) throw createError({ statusCode: 404, message: 'Opskrift ikke fundet' })
    console.error('Storyblok svarede ikke:', error?.statusCode ?? 'ingen forbindelse')
    throw createError({ statusCode: 503, message: 'Opskrifterne kan ikke hentes lige nu.' })
  }
}

/** Kladder vises kun, når adressen er underskrevet af Storybloks editor. */
export function isStoryblokPreview(event: H3Event) {
  const query = getQuery(event)
  const value = (key: string) => String(query[`_storyblok_tk[${key}]`] ?? '')
  const token = useRuntimeConfig(event).storyblokToken
  const age = Date.now() / 1000 - Number(value('timestamp'))
  if (!token || !value('token') || !(Math.abs(age) < PREVIEW_SECONDS)) return false
  const expected = createHash('sha1')
    .update(`${value('space_id')}:${token}:${value('timestamp')}`)
    .digest('hex')
  const given = value('token')
  return given.length === expected.length && timingSafeEqual(Buffer.from(given), Buffer.from(expected))
}
