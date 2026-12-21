import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: 'iwym5kgz',
  dataset: 'studio',
  useCdn: true,
  apiVersion: '2026-12-20',
})

const builder = imageUrlBuilder(client)

export function urlFor(source) {
  return builder.image(source)
}