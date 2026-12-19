// StarkLLM 2.8.3 (it): news pill, changelog entry, manual section and feature point, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.3 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novità in 2.8.3",
  "pill": "Connessioni che si avviano e strumenti che la chat usa davvero",
  "title": "Connessioni che si avviano e strumenti che la chat usa davvero",
  "notes": "- **Le connessioni a Git, Excel, Word, Blender e altri si avviano su Windows.** Windows 11 con Smart App Control bloccava i loro file di programma. StarkLLM include ora un Python firmato dal suo editore. Se una di queste connessioni non si avviava, la rimuova in Impostazioni › Connessioni e la aggiunga di nuovo. Excel e Word ora chiedono la cartella che possono usare: aggiunga di nuovo questi due in ogni caso.\n- **Gli strumenti connessi funzionano nella chat.** Una chiamata alla connessione «File» veniva tagliata quando la cartella ha un percorso lungo («Malformed Tool Call JSON»), oppure la risposta diceva che i documenti non ne parlano. Entrambi i problemi sono risolti: la chat usa lo strumento e, come prima, chiede conferma prima di ogni chiamata.\n- **Messaggi più chiari.** Quando Windows blocca un file di programma di una connessione, StarkLLM lo dice.\n- **La lingua della domanda.** In rari casi una domanda più lunga in un'altra lingua riceveva una risposta nella lingua precedente della chat. Il problema è risolto.\n\nOgni connessione chiede ancora conferma prima di leggere o modificare qualcosa. Le risposte dipendono dal modello di IA: un modello piccolo può ancora non accorgersi di uno strumento.\n\nI documenti, le chat e l'indice di ricerca restano come sono.",
  "manual": {
    "nav": "Novità in 2.8.3",
    "h2": "Novità in 2.8.3",
    "intro": "StarkLLM 2.8.3 ripara su Windows le connessioni a programmi come Git, Excel, Word e Blender, e la chat ora usa gli strumenti connessi. Tutte le novità di 2.8.2 (sotto) ne fanno ancora parte."
  },
  "features": {
    "tools": [
      {
        "k": "Strumenti connessi nella chat",
        "v": "Chieda di un file in una cartella che ha consentito e la chat usa la connessione. Le chiede conferma prima di ogni chiamata."
      }
    ]
  }
};
