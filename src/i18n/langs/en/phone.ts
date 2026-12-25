// Phone page (2026, new). Sources: docs/android-companion.md, docs/phone-away.md, RELEASE_NOTES.md 2.4.0–2.6.0 (app repo v2.6.0).
// The sections "How it connects" and the levels come from src/i18n/release250.ts (product.phone), which every language has.
export default {
  meta: {
    title: 'Phone: StarkLLM for Android | StarkLLM',
    description: 'The StarkLLM app for Android asks your computer about your documents, sends photos of letters and shows your deadlines. At home directly, away from home only if you allow it, encrypted from the phone to your computer.',
  },
  hero: {
    eyebrow: 'Android · preview',
    h1: 'Your phone asks. Your computer answers.',
    lede: 'The StarkLLM app for Android works together with your computer. The documents, the index and the AI model stay on the computer; the phone asks, sends photos of letters and shows your deadlines.',
  },
  does: {
    h2: 'What the phone does',
    items: [
      { icon: 'chat', title: 'Ask about your documents', text: 'Workspaces and chats of your computer, answers that appear as they are written, with the documents they used shown underneath, and the warning for quotations that are not in your documents.' },
      { icon: 'camera', title: 'Send letters', text: 'Take a photo of a letter or share a PDF from another app. Your computer reads it, including text in photos. Photos are deleted on the phone after sending.' },
      { icon: 'calendar', title: 'Deadlines', text: 'Overdue, today, this week, later. "Done" marks a deadline on the computer; a home-screen widget shows the next three.' },
      { icon: 'mic', title: 'Dictation', text: 'Hold the microphone button and speak. The speech model on your computer writes it down, not an online service.' },
      { icon: 'pc', title: 'This PC', text: 'Connection, version, AI model, backup and protection at a glance. With the highest permission (3/3): start a backup or switch StarkLLM to Offline, confirmed with your fingerprint.' },
      { icon: 'lock', title: 'App lock', text: 'Fingerprint when the app opens. While it is on, no screenshots and no preview in recent apps.' },
    ],
  },
  pair: {
    h2: 'Paired in three steps, at home',
    steps: [
      { t: 'Turn it on', v: 'On the computer, open Settings › Phone and turn the phone link on. It is off by default.' },
      { t: 'Show the QR code', v: 'The code is valid for 5 minutes and works once.' },
      { t: 'Scan it with the app', v: 'The phone remembers the computer\'s certificate and from then on talks only to that computer.' },
    ],
    note: 'One phone can be paired with several computers, and Settings › Phone on the computer lists every phone with "Remove".',
  },
  connects: { h2: 'How it connects', levelsH: 'Per phone, you choose what it may do' },
  relay: {
    h2: 'What the relay sees, and what it does not',
    lede: 'Away from home, the phone and your computer meet at the StarkLLM relay. A direct connection is tried first, and the relay is the fallback. The encryption runs from the phone to your computer either way, so the relay only passes on bytes.',
    cols: ['The relay sees', 'The relay never sees', 'The relay keeps'],
    sees: ['Which computer a connection is for (a random ID)', 'When a connection is made', 'How much data flows', 'The IP addresses of the phone and the computer (used only against misuse, not stored)'],
    never: ['Your questions and answers', 'Your documents and photos', 'The device token or your account'],
    keeps: ['A random ID per computer', 'A hash of the computer\'s secret', 'No content and no content logs'],
  },
  limits: {
    h2: 'Good to know',
    items: [
      'The app is a preview. The iPhone app is coming soon.',
      'Away from home works only while the computer is on, StarkLLM is running and the privacy switch is on Connected.',
      'Away from home, a direct encrypted connection is tried first, and the relay is the fallback. A direct connection depends on the networks and is not always possible.',
      'A question from the phone is answered on your computer without web search and without cloud models, also away from home.',
      'Android 10 or newer. The app has no analytics and no crash reporting service, and it does not use Google’s background services (Google Play services).',
    ],
  },
  play: { h2: 'Getting the Android app', text: 'The Android app is on Google Play in a test phase. Send your e-mail address to info@starkllm.com to get the link.' },
  shots: { pc: '12-settings-phone', phone: 'phone-01-chat' },
};
