// StarkLLM 2.8.4 (it): news pill, changelog entry, manual section and feature point, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.4 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novità in 2.8.4",
  "pill": "Risposte più rapide sui PC piccoli, backup più affidabili",
  "title": "Risposte più rapide sui PC piccoli, una data di disdetta che si può verificare, backup più affidabili",
  "notes": "- **PC piccoli.** Il modello di IA che StarkLLM configura su un PC con poca memoria ora risponde subito nella chat, senza prima ragionare. Se usa già `qwen3:4b`, lo mantiene, e il modello non scrive più i suoi ragionamenti prima della risposta. Nel nostro test su un PC senza scheda grafica, due frasi hanno richiesto 7 secondi invece di più di 7 minuti.\n- **Disdire un contratto in tempo.** Quando un contratto indica una fine chiara e un preavviso chiaro, StarkLLM conta a ritroso da quella fine e mostra la fine, il preavviso e l'ultimo giorno per darlo, così che Lei possa verificarli. Se il contratto lascia spazio a dubbi, StarkLLM non indica alcun giorno e rimanda alla clausola del contratto. L'elenco delle scadenze non mostra più la fine di un contratto come ultimo giorno per la disdetta. Le risposte dipendono dal modello di IA e possono ancora essere sbagliate: verifichi una scadenza importante nel contratto.\n- **Backup.** Un backup creato durante la lettura dei documenti è completo: StarkLLM copia l'indice di ricerca mentre non vi viene scritto nulla e controlla ogni copia. Se non ci riesce, lo dice. All'avvio successivo StarkLLM prova a riparare un indice di ricerca danneggiato. Se non è possibile, può comunque creare un backup cifrato: contiene i documenti, le chat e le impostazioni, ma non le memorie salvate, e StarkLLM glielo segnala.\n- **Ripristinare un backup cifrato.** Su Windows il ripristino di un backup cifrato restava incompiuto, anche dopo un riavvio. Ora viene completato all'avvio successivo. Se sul Suo PC c'è ancora un ripristino in attesa, questa versione lo completa all'apertura: i dati del backup prendono allora il posto dei dati attuali, che restano conservati in una copia finché Lei non la elimina.\n- **Primo avvio senza Ollama.** «Apri comunque StarkLLM» mostrava una pagina di accesso. Ora apre l'app.\n- **I backup che ha già.** Conservi i backup .zip meno recenti con la stessa riservatezza dei Suoi documenti, oppure crei un nuovo backup con questa versione ed elimini quelli vecchi.\n- Ripristinare un backup su un nuovo PC: dopo, chiuda completamente StarkLLM e lo riapra. Fino ad allora potrebbe mostrare la pagina di accesso.\n\nI documenti e le chat restano come sono.",
  "manual": {
    "nav": "Novità in 2.8.4",
    "h2": "Novità in 2.8.4",
    "intro": "Con StarkLLM 2.8.4 i PC con poca memoria rispondono subito, l'ultimo giorno per disdire un contratto viene contato a ritroso dalla sua fine e mostrato così che Lei possa verificarlo, e i backup vengono controllati meglio. Tutte le novità di 2.8.3 (sotto) ne fanno ancora parte."
  },
  "features": {
    "inbox": [
      {
        "k": "Ultimo giorno per la disdetta",
        "v": "Quando un contratto indica una fine chiara e un preavviso chiaro, StarkLLM conta a ritroso da quella fine e mostra la fine, il preavviso e l'ultimo giorno, così che Lei possa verificarli. Se il contratto lascia spazio a dubbi, non indica alcun giorno e rimanda alla clausola. Verifichi una scadenza importante nel contratto."
      }
    ]
  }
};
