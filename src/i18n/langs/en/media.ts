// Alt texts of the app screenshots and titles/captions of the videos, by media name (see "Media" in README.md).
// The screenshots come from StarkLLM 2.7.0 in this language (01-home, 08-web-search, 12-phone and a few others still from 2.6.0): src/assets/media/<lang>/<lang>-<name>.png and
// public/media/video/<lang>-<name>.{webm,mp4,jpg,vtt}. Until a file exists, the page shows a placeholder with this text.
export default {
  shots: {
    '01-home': 'StarkLLM start page: the next deadlines and payment dates found in letters, each with amount and page, and the newest documents',
    '02-inbox': 'StarkLLM inbox: one card per letter with sender, amounts and deadline, and a hint on letters to check before paying',
    '03-chat-sources': 'StarkLLM chat: a question about a letter is answered with the amount and the due date, with source chips under the answer',
    '04-source-page': 'A source opened at its page, with the passage the answer was based on marked',
    '05-scam-warning': 'A notice above an answer: the letter contains a hidden note to AI assistants, StarkLLM ignored it and advises checking the letter with the sender before paying',
    '06-book-summary': 'An answer about a whole book, built from chapter summaries, with the pages it covers',
    '07-image-question': 'A question about a pasted screenshot, answered by an image model on the computer',
    '08-recording': 'A meeting recording written down as a document with times, and a question about it',
    '09-web-task': 'A web task in the StarkLLM browser window with its address bar, the steps listed next to the page',
    '10-terminal': 'Terminal in a project folder: a file change shown before it is made, with buttons to allow it or not',
    '11-compare-models': 'Compare models: the same question answered by two local models side by side',
    '12-settings-phone': 'Settings, Phone: a paired Android phone with the switch "Also away from home (through the relay)"',
    '13-privacy-network': 'Settings, Privacy and network: the list of every connection with time, host and purpose, and the privacy switch with its levels',
    '14-themes': 'Settings, Appearance: the theme gallery, one light and one dark theme',
    '15-settings-models': 'Settings, Model and generation: the local chat model, whether it fits this computer, and the generation settings',
    'phone-01-chat': 'The StarkLLM app for Android: a question about an electricity bill, answered by the computer with the amount, the due date and source chips, then a scam warning for a parcel company reminder',
    'phone-02-home': 'The StarkLLM app for Android: the home screen with the next deadlines, the newest letters and a warning about a possible scam',
  },
  videos: {
    'v1-letter-answer': { title: 'A letter, a question, an answer with its source', caption: 'A letter is added. The answer names the amount and the date, and a click on the source opens the page.' },
    'v2-web-task': { title: 'A web task', caption: 'StarkLLM opens a site in its own browser window, clicks through it and answers with the link.' },
    'v3-terminal': { title: 'Terminal: help with code', caption: 'A change is shown first, runs after a yes, and "Undo the file changes" puts it back.' },
    'v4-inbox': { title: 'The inbox', caption: 'Letters become cases per sender, with deadlines, amounts and the page each one comes from.' },
    'v5-privacy': { title: 'Privacy and network', caption: 'Every connection is listed, and one switch takes StarkLLM offline.' },
  },
};
