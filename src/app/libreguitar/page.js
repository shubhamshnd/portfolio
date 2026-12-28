import { SITE, profile } from '@/data/site'
import { REPO, DOWNLOAD, app, shots, learn, play, songs, compare, faq } from '@/data/libreguitar'

const url = `${SITE}/libreguitar`
const share = { url: '/projects/libreguitar/share.png', width: 1200, height: 630, alt: shots.song.alt }

export const metadata = {
  title: app.metaTitle,
  description: app.description,
  applicationName: app.name,
  alternates: { canonical: '/libreguitar' },
  openGraph: { title: app.metaTitle, description: app.description, url, siteName: profile.name, type: 'website', images: [share] },
  twitter: { card: 'summary_large_image', title: app.metaTitle, description: app.description, images: [share] },
}

// Tells search engines this page is about a free app, and where to get it.
const schema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: app.name,
  url,
  description: app.description,
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Android, macOS, Windows',
  softwareVersion: '1.0.1',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  downloadUrl: DOWNLOAD,
  sameAs: REPO,
  screenshot: `${SITE}${shots.song.src}`,
  author: { '@type': 'Person', '@id': `${SITE}/#person`, name: profile.name, url: SITE },
}

const BTN = 'inline-flex min-h-11 items-center whitespace-nowrap rounded-md px-5 font-medium'
const H2 = 'text-2xl font-semibold tracking-tight text-head sm:text-3xl'

function Shot({ shot, eager }) {
  return <img src={shot.src} alt={shot.alt} width={1600} height={1058} loading={eager ? undefined : 'lazy'} fetchPriority={eager ? 'high' : undefined} className="h-auto w-full rounded-lg border border-line" />
}

function Points({ items }) {
  return (
    <dl className="mt-6 space-y-5">
      {items.map(([title, text]) => (
        <div key={title}>
          <dt className="font-medium text-head">{title}</dt>
          <dd className="mt-1 max-w-prose leading-relaxed">{text}</dd>
        </div>
      ))}
    </dl>
  )
}

function Buttons() {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <a href={DOWNLOAD} className={`${BTN} bg-accent text-bg hover:bg-accent/90`}>Download for free</a>
      <a href={REPO} className={`${BTN} border border-line text-head hover:border-accent`}>See it on GitHub</a>
    </div>
  )
}

export default function LibreGuitar() {
  return (
    <main className="mx-auto max-w-6xl px-4 pb-24 pt-4 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <a href="/" className="inline-flex min-h-11 items-center font-mono text-sm text-ink hover:text-accent">← shubhamshnd.in</a>

      <header className="mt-8 sm:mt-12">
        <p className="text-lg font-semibold text-accent">{app.name}</p>
        <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-head sm:text-6xl">{app.title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">{app.lead}</p>
        <Buttons />
        <p className="mt-4 max-w-2xl text-sm leading-relaxed">{app.platforms}</p>
      </header>

      <div className="mt-12"><Shot shot={shots.song} eager /></div>

      <section className="mt-20 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div>
          <h2 className={H2}>Learn guitar from zero</h2>
          <Points items={learn} />
        </div>
        <Shot shot={shots.lesson} />
      </section>

      <section className="mt-20 grid items-center gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="lg:order-2">
          <h2 className={H2}>Play 72 songs while it listens</h2>
          <Points items={play} />
        </div>
        <Shot shot={shots.chords} />
      </section>

      <section className="mt-20">
        <h2 className={H2}>Easy guitar songs, by the chords you know</h2>
        <p className="mt-4 max-w-prose leading-relaxed">Some of the songs in the app. Two chords are enough for the first ones.</p>
        <dl className="mt-6 divide-y divide-line border-y border-line">
          {songs.map(([chords, titles]) => (
            <div key={chords} className="grid gap-1 py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8">
              <dt className="font-medium text-head">{chords}</dt>
              <dd className="leading-relaxed">{titles.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-20">
        <h2 className={H2}>Which guitar learning apps are really free?</h2>
        <p className="mt-4 max-w-prose leading-relaxed">Most of them let you start for free and then ask for a subscription. This is what each one gave for free in December 2026.</p>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {compare.map(([name, free, pick]) => (
            <div key={name} className="grid gap-2 py-5 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
              <h3 className="font-medium text-head">{name}</h3>
              <p className="leading-relaxed"><span className="text-head">Free:</span> {free}</p>
              <p className="leading-relaxed">{pick}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className={H2}>Questions</h2>
        <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {faq.map(([q, a]) => (
            <div key={q}>
              <h3 className="font-medium text-head">{q}</h3>
              <p className="mt-1 max-w-prose leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20 border-t border-line pt-10">
        <h2 className={H2}>Why I made it</h2>
        <p className="mt-4 max-w-prose leading-relaxed">{app.why} I&apos;m <a href="/" className="text-accent underline underline-offset-4">{profile.name}</a>.</p>
        <Buttons />
      </section>
    </main>
  )
}
