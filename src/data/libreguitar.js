// All text on /libreguitar. The page explains the app to people looking for a free way to learn guitar.
export const REPO = 'https://github.com/shubhamshnd/libreguitar'
export const DOWNLOAD = `${REPO}/releases/latest`

export const app = {
  name: 'LibreGuitar',
  metaTitle: 'Free guitar learning app, no subscription | LibreGuitar',
  description:
    'A free guitar learning app for beginners. Learn ten chords, play 72 songs, and it listens to check you got them right. No subscription or ads. Android, Mac, Windows.',
  title: 'A free guitar learning app with no subscription',
  lead: 'LibreGuitar is a free, open-source app for beginners. It takes you from holding the guitar to playing songs. It listens through your microphone and tells you when a chord is right. There is no trial, no account and no ads.',
  platforms: 'Android, Mac and Windows, version 1.0.1. The code is on GitHub, with steps to build it for iPhone and the web.',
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

// Titles from the app's own song list, grouped by the chords they use there.
export const songs = [
  ['Em and D', ['A Horse with No Name', 'Break On Through', 'Drunken Sailor', 'Shady Grove']],
  ['D and A', ['Jambalaya', 'Achy Breaky Heart', 'Clementine', 'Tom Dooley']],
  ['A, D and E', ['Three Little Birds', 'Wild Thing', 'Chasing Cars', 'Stir It Up', 'La Bamba', 'Amazing Grace']],
  ['G, C, D and Em', ['Zombie', 'Stand by Me', 'Wagon Wheel', 'Take Me Home, Country Roads', 'Brown Eyed Girl', 'Good Riddance']],
  ['C, G, Am and F', ["Let It Be", "I'm Yours", 'Save Tonight']],
  ['D, A, Bm and G', ['With or Without You', 'Photograph', 'Love Story', "Don't Stop Believin'"]],
]

// Compared honestly: people searching for this deserve the right answer, even when it is another app.
// Checked on each maker's own site on 28 December 2026.
export const compare = [
  ['LibreGuitar', 'Everything: all lessons, all songs and the microphone check.', 'Choose it if you want an app that checks your chords and never asks you to pay. It has no videos and no teacher.'],
  ['JustinGuitar', 'The beginner course on the website. The Lessons & Songs app is a paid subscription.', 'Choose it if you learn best from a teacher on video. It works well next to LibreGuitar.'],
  ['Simply Guitar', 'The first part of the Guitar Basics I course. The rest needs a subscription.', 'Choose it if you want a polished phone app with video lessons and do not mind paying.'],
  ['Yousician', 'A 7-day trial of Premium+ for new customers. Unlimited lessons need a paid plan.', 'Choose it if you want a very large song catalogue, or other instruments too.'],
]

export const faq = [
  ['Can I learn guitar with a free app?', 'You can learn the basics: how to hold the guitar, the common open chords, changing between them and playing full songs. That is what LibreGuitar covers. A teacher or a video course helps more with posture and technique.'],
  ['Is LibreGuitar really free?', 'Yes. Every lesson and song is free, and there are no ads. If it helps you, you can sponsor it on GitHub, but nothing depends on that.'],
  ['Does it work with an acoustic guitar?', 'Yes. It listens through the microphone in your phone or computer, so you do not need a cable or any extra gear.'],
  ['Does it work offline?', 'Yes, once it is installed. You only need the internet to browse the song store.'],
  ['Does it record me?', 'No. The sound is checked on your own phone or computer. It is not saved or sent anywhere.'],
  ['Is there an Android app?', 'Yes. It is not in the Play Store yet, so download the APK file from GitHub and open it on your phone. The download page has the steps.'],
  ['Is there an iPhone app?', 'Not in the App Store yet. If you have a Mac, you can build it from the code on GitHub.'],
  ['Why do I get a warning when I open it?', 'It does not come from an app store, and it has no paid Apple or Microsoft certificate. The download page explains how to open it the first time.'],
]
