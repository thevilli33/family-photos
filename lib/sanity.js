import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: 'pjfrbylk',
  dataset: 'production',
  apiVersion: '2025-01-01',
  useCdn: true,
})

export const slugify = (s) =>
  String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

// Build an image URL from a Sanity image asset reference
export function imageUrl(ref, { w, h, dl, q = 80 } = {}) {
  // ref looks like image-<id>-<WxH>-<ext>
  const [, id, dims, ext] = ref.split('-')
  const base = `https://cdn.sanity.io/images/pjfrbylk/production/${id}-${dims}.${ext}`
  const p = new URLSearchParams()
  if (w) p.set('w', w)
  if (h) p.set('h', h)
  if (w || h) { p.set('q', q); p.set('auto', 'format'); if (w && h) p.set('fit', 'crop') }
  if (dl) p.set('dl', dl)
  const qs = p.toString()
  return qs ? `${base}?${qs}` : base
}

export async function getTrips() {
  const trips = await client.fetch(
    `*[_type=="trip" && !(_id in path("drafts.**"))] | order(year desc, name asc){
      _id, name, year,
      "cover": coalesce(coverPhoto.asset._ref, photos[0].asset._ref),
      "count": count(photos)
    }`,
    {},
    { next: { revalidate: 60 } }
  )
  return trips.map((t) => ({ ...t, slug: slugify(t.name) }))
}

export async function getTrip(year, slug) {
  const trips = await getTrips()
  const match = trips.find((t) => String(t.year) === String(year) && t.slug === slug)
  if (!match) return null
  const photos = await client.fetch(
    `*[_id==$id][0].photos[]{ _key, caption, "ref": asset._ref }`,
    { id: match._id },
    { next: { revalidate: 60 } }
  )
  return { ...match, photos: (photos || []).filter((p) => p.ref) }
}
