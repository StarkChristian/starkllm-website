// StarkLLM 2.10 (en): news pill, manual section, help note, three new help problems, feature points and the phone page's
// 2.10 cards (phone), written from the merged changes since 2.9.2 and the app's own help (frontend/help/en), and the
// changelog entry (title, notes) from the release notes (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.10.0 or newer (src/i18n/release281.ts).
export default {
  "tag": "New in 2.10",
  "pill": "Talk with StarkLLM, translate letters, fill in forms",
  "manual": {
    "nav": "New in 2.10",
    "h2": "New in 2.10",
    "intro": "With StarkLLM 2.10 you can talk with StarkLLM and hear the answer, read a letter side by side in your own language, get help with a PDF form, and scan a letter straight into the inbox. Everything new in 2.9 (below) is still part of it.",
    "list": "- **Talk.** Hold a button, speak, and hear the answer. Your voice is written down on your computer and not kept. StarkLLM always says that its voice is an AI voice.\n- **Translate a letter.** In the preview, **Translate** shows the letter and a translation in plain words side by side, paragraph by paragraph. Only a model on your computer translates. The original counts.\n- **PDF forms.** StarkLLM lists the boxes of a form and explains each one with **What do I put here?**. **Fill in** proposes only what it knows from your memory and says where it comes from. Then save or print the form.\n- **Scan a letter.** In the **Inbox**, a scanner on your home network scans straight into StarkLLM. All pages become one PDF.\n- **Temporary chat.** A chat that is not saved and not remembered. It disappears when you close it.\n- **Go back in a chat.** **Rewind to here** takes the later messages out, and **New chat from here** starts a new chat at that point. Removed messages go to the trash.\n- **Lock StarkLLM with Windows Hello.** Off by default. While StarkLLM is locked, your chats stay hidden and your phone cannot use it.\n- **Deadlines as a calendar.** The deadlines can be shown as a list or as a calendar, in Persian with the Persian calendar.\n- **A question before secrets.** When a message looks like a password, PIN, code, card number or IBAN, StarkLLM asks before it sends it."
  },
  "help": "New in 2.10: Talk, translating a letter, PDF forms, the scan button in the inbox, the temporary chat and the Windows Hello lock. The help centre in the app (F1) explains each of them. Its page \"What is new in StarkLLM 2.10\" lists the changes in plain words.",
  "problems": {
    "h": "New in 2.10",
    "items": [
      {
        "q": "29. Talk does not hear me, or I hear no answer",
        "cause": "Talk needs the microphone, a speech model on your computer and a voice for the language of the answer. Without a voice for that language the answer is only written.",
        "fix": [
          "Allow the microphone for StarkLLM in the Windows settings (Privacy > Microphone), or on a Mac in System Settings (Privacy & Security > Microphone).",
          "Hold the button for the whole time you speak, or turn on \"Tap to start and stop\". A press that is much too short is ignored.",
          "Check that \"Read answers aloud\" is on. Add a voice under Settings > Look and language > Languages.",
          "If the voice interrupts itself, use headphones or turn off \"Interrupt by speaking\"."
        ]
      },
      {
        "q": "30. \"No scanner found\"",
        "cause": "The scanner and the computer must be on the same home network, and the privacy switch must be on \"Connected\". Some scanners do not answer the search.",
        "fix": [
          "Switch the scanner on and wake it up. Check that it is not on a guest network.",
          "Set the privacy switch at the top to \"Connected\".",
          "Type the scanner's address (for example 192.168.1.40) and choose \"Add scanner\". The address is on the scanner's display or in the list of devices of your router.",
          "If your scanner cannot scan over the network, let it save into a folder and add that folder under Settings > Documents and letters > Letters from a folder."
        ]
      },
      {
        "q": "31. \"Translation needs a model that runs on this computer\"",
        "cause": "StarkLLM translates a letter only with an AI model on your computer, never with a cloud model.",
        "fix": [
          "Choose a model that runs on this computer in the Model Hub, then press \"Translate\" again.",
          "A very long letter is translated in parts. \"Stop\" ends it; what is translated stays."
        ]
      }
    ]
  },
  "features": {
    "documents": [
      {
        "k": "Translate a letter",
        "v": "Press Translate in the preview: the letter and a translation in plain words stand side by side, paragraph by paragraph. Amounts, dates and IBANs are checked against the original. Only a model on your computer translates, and the original counts."
      },
      {
        "k": "PDF forms",
        "v": "StarkLLM lists the boxes of a PDF form and explains each one in plain words with \"What do I put here?\". \"Fill in\" proposes only what it knows from your memory and says where it comes from. Tax, ID and bank numbers you type yourself. What you typed stays when you go back to the boxes. Then save or print the form."
      },
      {
        "k": "Go back in a chat",
        "v": "\"Rewind to here\" takes the later messages out of a chat, and \"New chat from here\" starts a new chat at that point. Removed messages go to the trash and can be brought back."
      },
      {
        "k": "Delete for good",
        "v": "Data you delete for good is overwritten in the database, not only marked as free. The first start after the update rewrites the database once, after a copy of it and only when there is enough free disk space. It can take a few minutes."
      }
    ],
    "privacy-switch": [
      {
        "k": "Temporary chat",
        "v": "For a question that nothing should keep: a temporary chat is not saved, not remembered and not found in the search. It disappears when you close it."
      },
      {
        "k": "Lock with Windows Hello",
        "v": "Off by default. StarkLLM asks for Windows Hello when it starts and after you were away. Until then your chats stay hidden and your phone cannot use StarkLLM. The lock hides StarkLLM; it does not encrypt anything. If Windows Hello cannot be used at all, StarkLLM also opens after you lock the computer (Windows key + L) and sign in to Windows again."
      }
    ],
    "inbox": [
      {
        "k": "Deadlines as a calendar",
        "v": "Show the deadlines as a list or as a calendar. In Persian the calendar uses the Persian months."
      },
      {
        "k": "One card per deadline",
        "v": "The start page shows a card for each deadline that comes up, with a Done button."
      }
    ],
    "safety": [
      {
        "k": "A question before secrets",
        "v": "When a message looks like a password, PIN, code, card number or IBAN, StarkLLM asks before it sends it."
      }
    ],
    "scans": [
      {
        "k": "Scan a letter",
        "v": "In the Inbox, a scanner on your home network scans straight into StarkLLM, with no driver to install. All pages become one PDF. The privacy switch must be on Connected, and the pages go from the scanner to your computer only."
      }
    ],
    "voice": [
      {
        "k": "Talk",
        "v": "Hold a button, speak, and hear the answer. Your voice is written down on your computer and not kept. You can stop the voice with Esc or by speaking. StarkLLM always says that its voice is an AI voice, not a person."
      },
      {
        "k": "Talk your way",
        "v": "Hold the button or the space bar, or tap once to start and once to send. \"Send when I stop speaking\" and \"Always confirm before sending\" are in the Talk settings. Talk works with the keyboard and with a screen reader."
      },
      {
        "k": "The answer as it is written",
        "v": "Talk reads the same answer as the chat, with every amount, date and number as written. An IBAN is read in groups of four. A long answer stops at a good place, and \"Read the rest\" goes on."
      },
      {
        "k": "Always a computer voice",
        "v": "At the start Talk says that it is an AI voice, and the panel shows \"Computer voice\" while it speaks. If the microphone gives no sound, Talk ends the turn with a message. These notices cannot be turned off."
      }
    ]
  },
  "phone": {
    "h2": "New on the phone with 2.10",
    "items": [
      {
        "icon": "key",
        "title": "Pairing that you allow",
        "text": "The phone and the computer show the same six digits, and a phone is paired only after you press \"Allow\" on the computer. The code on the computer is larger and sits on a white border, and the camera opens only when you tap. If it does not read the code within 10 seconds, the app says what to try."
      },
      {
        "icon": "calendar",
        "title": "Reminders with the computer off",
        "text": "The phone keeps the deadlines and hints of the next 30 days, so reminders still come when the computer is off. No cloud account is used."
      },
      {
        "icon": "doc",
        "title": "The right letter",
        "text": "A question from the phone is answered from the letter you just sent or showed, also when you photograph a letter inside a chat."
      },
      {
        "icon": "home",
        "title": "Clear when it cannot connect",
        "text": "Away from home, the app shows \"Not reachable\" within 15 seconds and says why, and it notices just as fast when the computer is back. If the computer removed the phone, the app says so. The computer renews its certificate without pairing again."
      },
      {
        "icon": "chat",
        "title": "A document in a chat",
        "text": "A document you attach in a chat goes with your next question, on Android and on the iPhone. A report on an answer made on the phone shows on the computer within about 20 seconds."
      },
      {
        "icon": "phone",
        "title": "iPhone: VoiceOver and large text",
        "text": "VoiceOver reads the month of a date as a word. With large text, Lucy and the dot of a deadline grow, and chat titles are not cut."
      },
      {
        "icon": "globe",
        "title": "More languages",
        "text": "The Android app now also speaks Russian, Hindi, Indonesian and Portuguese of Portugal."
      }
    ],
    "pairNote": "Since 2.10, the phone and the computer then show the same six digits. If they match, press \"Allow\" on the computer."
  }
};
