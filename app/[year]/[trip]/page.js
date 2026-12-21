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
    thumb: imageUrl(p.ref, { w: 500, h: 500 }),
    large: imageUrl(p.ref, { w: 1800 }),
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
