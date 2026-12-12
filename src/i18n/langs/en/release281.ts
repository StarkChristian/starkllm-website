// StarkLLM 2.8.1 (en): news pill, changelog entry, manual section, help note and feature points, translated from the
// release notes of the app (PR 505, RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.1 or newer
// (src/i18n/release281.ts), so an early merge is harmless.
export default {
  "tag": "New in 2.8.1",
  "pill": "Help on board, long chats that remember",
  "manual": {
    "nav": "New in 2.8.1",
    "h2": "New in 2.8.1",
    "intro": "StarkLLM 2.8.1 brings help into the app, long chats that remember more and clearer answers from your documents. Everything new in 2.8.0 and earlier versions (below) is still part of the app."
  },
  "help": "Since 2.8.1 the app has help on board: a short guided tour at the first start, a help centre (F1), Lucy, who answers questions about StarkLLM from the help on your PC, and a form for support requests and suggestions.",
  "features": {
    "documents": [
      {
        "k": "Long chats",
        "v": "A running summary keeps early facts, and a meter shows how full the conversation is; you choose the size in Settings › Chat. A pinned message stays word for word."
      },
      {
        "k": "Better answers from documents",
        "v": "A small workspace is read whole; in larger ones the best passages of every document are used."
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
