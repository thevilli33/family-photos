import Link from 'next/link'
import { getTrips, imageUrl } from '../lib/sanity'

export const dynamic = "force-dynamic"

export default async function Home() {
  const trips = await getTrips()
  const years = [...new Set(trips.map((t) => t.year))]
  if (!trips.length) return <p className="empty">No trips yet. Add one in the Studio.</p>
  return (
    <>
      {years.map((y) => (
        <section key={y}>
          <h2>{y}</h2>
          <div className="grid folders">
            {trips.filter((t) => t.year === y).map((t) => (
              <Link key={t._id} href={`/${t.year}/${t.slug}`} className="folder">
                {t.cover ? <img src={imageUrl(t.cover, { w: 600, h: 400 })} alt="" loading="lazy" /> : <div className="ph" />}
                <span className="name">{t.name}</span>
                <span className="count">{t.count} photos</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
