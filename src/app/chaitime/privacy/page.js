import { profile } from '@/data/site'

const title = 'Chai Time: Scroll & Play privacy policy'
const description = 'What the Chai Time app saves on your phone, when it uses the internet, and how to delete your data.'

export const metadata = {
  title,
  description,
  alternates: { canonical: '/chaitime/privacy' },
  openGraph: { title, description, url: '/chaitime/privacy', siteName: profile.name, type: 'website' },
}

const LINK = 'text-accent underline underline-offset-4'

const sections = [
  ['The short version', 'Chai Time does not collect your personal data. The app has no accounts, no advertising and no tracking.'],
  ['What stays on your phone', 'Your progress, coins, stickers and settings are saved on your phone. I cannot see them. If you have phone backup switched on, Google or Apple may include them in your own backup.'],
  [
    'When the app uses the internet',
    <>
      When it opens, the app checks for new levels in a public folder on GitHub. It sends no information about you or your game. As with any website, GitHub receives your IP address to answer the request and handles it under the{' '}
      <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" className={LINK}>GitHub privacy statement</a>. I do not receive it. The games also work without internet.
    </>,
  ],
  ['Deleting your data', 'Delete the app, or clear its storage in your phone settings, and everything it saved on the phone is removed. A copy in your own phone backup can be removed in your Google or Apple backup settings.'],
  ['Children', 'The app is not aimed at children, and it does not knowingly collect data from anyone.'],
  ['Changes', 'If a later version changes what the app does with data, for example by adding ads or payments, this page will be updated before that version is released.'],
  ['Contact', <>Questions about privacy? Write to <a href={`mailto:${profile.email}`} className={LINK}>{profile.email}</a>.</>],
]

export default function ChaiTimePrivacy() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-24 pt-4 sm:px-6">
      <a href="/" className="inline-flex min-h-11 items-center font-mono text-sm text-ink hover:text-accent">← shubhamshnd.in</a>
      <h1 className="mt-8 text-3xl font-bold leading-tight tracking-tight text-head sm:text-5xl">{title}</h1>
      <p className="mt-6 max-w-prose leading-relaxed">Last updated: 2 January 2027. This policy covers the Chai Time app (com.chaitime.games) for Android and iPhone, published by shubhamshnd.</p>
      {sections.map(([heading, text]) => (
        <section key={heading} className="mt-10">
          <h2 className="text-xl font-semibold tracking-tight text-head">{heading}</h2>
          <p className="mt-3 max-w-prose leading-relaxed">{text}</p>
        </section>
      ))}
    </main>
  )
}
