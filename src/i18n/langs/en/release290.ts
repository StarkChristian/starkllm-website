// StarkLLM 2.9.0 (en): news pill, changelog entry and manual section, written from the release notes of the app
// (RELEASE_NOTES.md) in a shorter form, and the words of the first Mac version (`mac`, src/i18n/release290.ts).
// Nothing of it shows before the GitHub release is 2.9.0 or newer (src/i18n/release281.ts); the Mac download and the
// Mac requirements show only when that release has the Mac disk image.
export default {
  "tag": "New in 2.9.0",
  "pill": "StarkLLM for Mac, Portuguese, tables from PDFs",
  "title": "StarkLLM for Mac, Portuguese, tables from PDFs, dates that are counted",
  "notes": "- **StarkLLM for Mac.** The first version for Macs with Apple silicon. See \"StarkLLM for Mac\" below.\n- **Portuguese.** The app, its help and the installer now speak Portuguese. It is the eleventh language.\n- **Tables in PDFs.** A table with lines in a PDF can be looked at as a table and saved as a CSV or Excel file. An answer names the cell it comes from, for example \"table 1, B2\". A PDF you added before this version has to be read again first.\n- **Dates are counted, not guessed.** The days between two dates, the days until a date, working days and dates in the Persian calendar are worked out by the program instead of the AI model.\n- **Slow computers.** An answer that takes too long is no longer lost: what was written stays, and StarkLLM says what you can do.\n- **Small PCs.** Answers about your documents come faster on a PC with little memory and no graphics card.\n- **Long chats in Persian, Arabic and other scripts** keep the facts from their beginning.\n- **One letter, one answer.** A question about \"this letter\" is answered from that letter alone, not from other letters in the workspace.\n- **Buttons that explain themselves.** Point at a button of the message box, or press it long, and it says what it does.\n- **Saved e-mails.** An .eml file can be added as a document. Its attachments are read too.\n- **What StarkLLM knows about you.** You can see, change and delete it, and switch memory on or off for each workspace. StarkLLM asks before it keeps something from a chat.\n- **Text size and fonts.** Text from 85 to 200 percent, and a choice of fonts. One of them is easier to read with dyslexia.\n- **Settings in ten clear pages,** with a trash for deleted items.\n- **Voices.** Dictation in your own languages, and reading aloud with a voice for each language.\n- **Is this letter fake?** A question whether a letter is phishing or fake gets the scam check in every language.\n- **Backup.** A workspace that you open while a backup runs no longer spoils the backup.\n- **Long chats.** An answer that went round in circles and was stopped is no longer copied into later answers.\n- **Uncensored models.** The Model Hub has a closed section of its own for models whose refusals were removed by other people. Each card names the maker, the licence and our own test. They are never chosen by themselves: you open the section and decide. They are not made by StarkLLM, and you are responsible for what you do with their answers. They are offered for PCs with a graphics card of 8 GB or more.\n- **Cloud models.** A model that runs on Ollama’s servers has a “Cloud” mark, and its answers say which model wrote them.\n- **Your own models.** A model you made yourself with Ollama never becomes the chat model by itself. You can still choose it in the Model Hub.\n- **A badge at the top** shows whether StarkLLM is connected, offline or confidential.\n- **Coming soon: install with winget and Homebrew.** After the release, StarkLLM can also be installed from the terminal: with winget on Windows and with Homebrew on the Mac.\n- More security improvements and many smaller fixes.\n\n### StarkLLM for Mac (first version)\n\n- **You need:** a Mac with Apple silicon (M1 or newer), macOS 15 or newer, 8 GB of memory (16 GB or more is better), 15 GB of free space, and [Ollama](https://ollama.com), which runs the AI models. Intel Macs are not supported.\n- **Install:** open the .dmg file and drag StarkLLM to Applications. The app is signed and checked by Apple.\n- **Macs with less than 20 GB of memory:** a new installation gets the smaller AI model.\n- **Not on the Mac yet:** web tasks in StarkLLM's own browser window, the terminal, connections that start a program, recording the sound of the Mac in a meeting, and installing updates by itself. StarkLLM tells you about a new version and opens the download page.\n\n### The Android app\n\n- **Portuguese.** The Android app speaks Portuguese too.\n- **Tablets.** In a wide window the list of chats and the open chat are side by side. In Persian and Arabic the list is on the right.\n- **Language.** Changing the language changes the whole app at once. The language can be chosen before the phone is paired with the PC.\n- **What you typed stays** when you turn the tablet, and when Android closed the app in the background.\n- **A new chat page and start page.** The app says honestly whether the PC can be reached, and it opens without it too.\n\nAnswers depend on the AI model and can still be wrong: please check an important date or amount against the letter.\n\nYour documents, chats and search index stay as they are.",
  "manual": {
    "nav": "New in 2.9.0",
    "h2": "New in 2.9.0",
    "intro": "With StarkLLM 2.9.0 there is a first version for Macs with Apple silicon, the app speaks Portuguese, tables in PDFs can be looked at and saved, and dates are counted by the program instead of the AI model. Everything new in 2.8.4 (below) is still part of it."
  },
  "mac": {
    "was": "Mac: coming soon. The Mac version is in its final tests and will be released soon, signed with our Apple developer certificate.",
    "now": "Mac: Apple silicon (M1 or newer) with macOS 15 or newer. Intel Macs are not supported.",
    "lede": "Free for Windows 10 and 11 and for Macs with Apple silicon. Your documents stay on your computer.",
    "button": "Download v{v} for Mac (.dmg)",
    "h": "StarkLLM for Mac (first version)",
    "os": "macOS {v} or newer",
    "chip": [
      "Processor",
      "Apple silicon (M1 or newer). Intel Macs are not supported."
    ],
    "ollama": [
      "Also needed",
      "Ollama, which runs the AI models (ollama.com)"
    ],
    "install": "Install on the Mac: open the .dmg file and drag StarkLLM to Applications. The app is signed and checked by Apple.",
    "notYet": "Not on the Mac yet: web tasks in StarkLLM's own browser window, the terminal, connections that start a program, recording the sound of the Mac in a meeting, and installing updates by itself. StarkLLM tells you about a new version and opens the download page.",
    "size": "Mac file size",
    "file": "Mac disk image",
    "verify": "Verify in Terminal on the Mac:",
    "terminal": "On the Mac, install StarkLLM with the .dmg file from the download page.",
    "desc": "Download StarkLLM {v} for Windows and Mac: a free, open-source AI assistant that answers from your documents on your computer. Installer, SHA-256, setup.",
    "winButton": "Download v{v} for Windows (.exe)",
    "termText": "One line in Terminal downloads the latest release from GitHub, checks its SHA-256 checksum, its Apple signature and that Apple has checked it, and only then copies StarkLLM to Applications.",
    "swap": [
      [
        "Windows 10 and 11, 64-bit.",
        "Windows and Mac."
      ],
      [
        "· Windows 10 and 11 ·",
        "· Windows and Mac ·"
      ]
    ],
    "featuresNote": "Web tasks and the terminal are not on the Mac yet.",
    "metaSwap": [
      "Windows PC",
      "Windows PC or Mac"
    ],
    "faqQ": "Is there a version for Mac?",
    "heroMac": "Download for Mac",
    "heroAny": "Download for free",
    "metaMac": "Mac with Apple silicon"
  }
};
