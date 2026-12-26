// All text on /libreguitar. The page explains the app to people looking for a free way to learn guitar.
export const REPO = 'https://github.com/shubhamshnd/libreguitar'
export const DOWNLOAD = `${REPO}/releases/latest`

export const app = {
  name: 'LibreGuitar',
  metaTitle: 'LibreGuitar: free guitar learning app, no subscription',
  description:
    'Learn guitar from zero for free. LibreGuitar teaches ten chords and 72 songs, and listens through your microphone to check what you play. No subscription, account or ads. For Mac and Windows.',
  title: 'A free guitar learning app with no subscription',
  lead: 'LibreGuitar takes you from holding the guitar to playing songs. It listens through your microphone and tells you when a chord is right. There is no trial, no account and no ads.',
  platforms: 'Mac and Windows, version 1.0.0. The code is on GitHub, with steps to build it for iPhone, Android and the web.',
  why: "I wanted to learn a few songs, and the guitar apps I found cost a lot. So I built one, and I'm giving it away.",
}

export const shots = {
  song: { src: '/projects/libreguitar/song.png', alt: 'LibreGuitar playing Shady Grove: the Em chord diagram, the words, the strumming pattern and the next chord, D' },
  lesson: { src: '/projects/libreguitar/lesson.png', alt: 'A LibreGuitar lesson that builds the Em chord finger by finger, with two ways to hold it' },
  chords: { src: '/projects/libreguitar/chords.png', alt: 'The LibreGuitar chord library, with the Em chord and its fingerings' },
}

export const learn = [
  ['Start from nothing', 'The first lessons cover how to hold the guitar, tune it and read a chord diagram.'],
  ['Learn ten chords in order', 'Em, D, A, E, G, C, Am, Dm, F and Bm. Each one comes with at least five songs that use it.'],
  ['Hold chords your way', 'Most chords have more than one fingering. Pick the one that feels comfortable and the lessons and songs follow it.'],
]

export const play = [
  ['It waits for you', 'In a song, the app can wait until it hears the right chord before it moves on. When you are ready, play along in time and get a score.'],
  ['Slow it down', 'Change the speed, repeat a part, or strum once a bar until the changes feel easy.'],
  ['Add your own songs', 'Paste chords from any chord site, or add a song from the free song store.'],
]

// Compared honestly: people searching for this deserve the right answer, even when it is another app.
export const choose = [
  ['You want an app that checks your chords, for free', 'LibreGuitar. Nothing in it is locked or paid.'],
  ['You learn best from a teacher on video', 'JustinGuitar. The beginner lessons on its website are free and very good. LibreGuitar has no videos, so the two work well together.'],
  ['You want a polished phone app and a big song catalogue', 'Simply Guitar or Yousician. Expect to pay a subscription for most of it.'],
]

export const faq = [
  ['Is LibreGuitar really free?', 'Yes. Every lesson and song is free, and there are no ads. If it helps you, you can sponsor it on GitHub, but nothing depends on that.'],
  ['Does it work with an acoustic guitar?', 'Yes. It listens through the microphone in your computer, so you do not need a cable or any extra gear.'],
  ['Does it work offline?', 'Yes, once it is installed. You only need the internet to browse the song store.'],
  ['Does it record me?', 'No. The sound is checked on your own computer. It is not saved or sent anywhere.'],
  ['Is there an iPhone or Android app?', 'Not in the app stores yet. You can build both from the code on GitHub today.'],
  ['Why does my computer warn me when I open it?', 'The app is not signed with a paid Apple or Microsoft certificate. The download page explains how to open it the first time.'],
]
