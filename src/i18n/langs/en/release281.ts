// StarkLLM 2.8.1 (en): news pill, changelog entry, manual section, help note and feature points, translated from the
// release notes of the app (PR 505, RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.1 or newer
// (src/i18n/release281.ts), so an early merge is harmless.
export default {
  "tag": "New in 2.8.1",
  "pill": "Help on board, long chats that remember",
  "manual": {
    "nav": "New in 2.8.1",
    "h2": "New in 2.8.1",
    "intro": "StarkLLM 2.8.1 brings help into the app, long chats that remember more, clearer answers from your documents and a stronger check for scam messages. Everything new in 2.8.0 and earlier versions (below) is still part of the app."
  },
  "help": "Since 2.8.1 the app has help on board: a short guided tour at the first start, a help centre (F1), Lucy, who answers questions about StarkLLM from the help on your computer, and a form for support requests and suggestions.",
  "features": {
    "documents": [
      {
        "k": "Long chats",
        "v": "A running summary keeps early facts, and a meter shows how full the conversation is. You choose the size in Settings › Chat. A pinned message stays word for word."
      },
      {
        "k": "Better answers from documents",
        "v": "A small workspace is read whole. In larger ones, the best passages of every document are used."
      },
      {
        "k": "Correct dates",
        "v": "If an answer gives a wrong deadline date or weekday, StarkLLM adds a line with the correct one."
      }
    ],
    "scans": [
      {
        "k": "Scanned letters",
        "v": "Scanned letters and payslips are now found more reliably by search."
      }
    ],
    "safety": [
      {
        "k": "Suspicious letters and texts",
        "v": "When you ask \"should I pay this?\", the scam warning comes first, and the scammer's account number and payee name are not repeated. Warnings help, but they cannot catch every scam."
      }
    ],
    "tools": [
      {
        "k": "n8n from the chat",
        "v": "With your own n8n, StarkLLM can list, explain, create, change and test your workflows through n8n's own MCP access. It asks before it switches a workflow on or deletes one, and keeps a backup before every change. n8n is a separate program; StarkLLM does not include it."
      }
    ],
    "themes": [
      {
        "k": "Doodle Night by default",
        "v": "Everyone who never chose a theme sees StarkLLM in Doodle Night."
      }
    ]
  }
};
