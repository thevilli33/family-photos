import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getTrip, imageUrl } from '../../../lib/sanity'
import Gallery from './Gallery'

export const dynamic = "force-dynamic"

export default async function TripPage({ params }) {
  const { year, trip: slug } = await params
  const trip = await getTrip(year, slug)
  if (!trip) notFound()
  const photos = trip.photos.map((p, i) => ({
    key: p._key,
    caption: p.caption || '',
    thumb: imageUrl(p.ref, { w: 360, h: 360, q: 60 }),
    large: imageUrl(p.ref, { w: 1280, q: 70 }),
    download: imageUrl(p.ref, { dl: `${trip.year}-${slug}-${i + 1}` }),
  }))
  return (
    <>
      <p className="crumbs"><Link href="/">All years</Link> / {trip.year}</p>
      <h1>{trip.name} <small>{trip.year}</small></h1>
      <Gallery photos={photos} />
    </>
  )
}
