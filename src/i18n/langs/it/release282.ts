// StarkLLM 2.8.2 (it): news pill, changelog entry, manual section and feature points, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.2 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novità della 2.8.2",
  "pill": "Attività web più sicure, scadenze calcolate correttamente",
  "title": "Attività web più sicure, scadenze calcolate correttamente, una pagina della chat più ordinata",
  "notes": "- **Attività web che si attengono alle Sue parole.** Prima di prenotare, StarkLLM confronta il giorno e l’ora con la Sua richiesta e non inserisce numeri o nomi che non ha fornito. Se manca qualcosa, StarkLLM chiede una volta e poi dice chiaramente che cosa non è riuscito a fare. Un numero di telefono che non compariva in nessuna pagina viene tolto dalla risposta.\n- **Cookie e accesso.** La Sua scelta per i banner dei cookie vale per ogni attività web. Una pagina che chiede una passkey non apre più la finestra di Windows durante un’attività.\n- **L’interruttore della privacy ferma anche ciò che è in corso.** Offline e Riservato ora fermano subito i download e le risposte online in corso. Due eccezioni: una ricerca web già avviata può durare ancora qualche secondo e, con Docker, un download già iniziato del motore stesso prosegue fino alla fine.\n- **Scadenze dalle Sue lettere.** I termini che decorrono dalla data della lettera, da un acquisto o da un contratto vengono contati da quel giorno, in tutte e dieci le lingue. L’ultimo giorno per opporsi, l’ultimo giorno per restituire qualcosa e la prima data utile di fine contratto vengono indicati con più affidabilità.\n- **Buste paga e importi.** Lo stipendio netto viene letto dalla busta paga stessa, e la differenza tra due mesi la calcola il programma, non il modello di IA.\n- **Segnali di truffa.** Una lettera con segnali di truffa non viene più definita autentica, e un falso sollecito non prende più il posto della fattura vera. Le normali condizioni dei contratti telefonici in arabo e in turco non vengono più segnalate. Questi avvisi aiutano, ma non possono riconoscere ogni truffa.\n- **Una pagina della chat più ordinata.** Gli interruttori del campo del messaggio sono nel menu «+».\n- **n8n.** Acceda una volta e resti connesso, anche dopo un riavvio di n8n. Crei un workflow da passaggi semplici o da un modello, e ne ripristini uno eliminato.\n- **Se il motore non parte,** l’app propone subito una versione più recente, se consente la ricerca di aggiornamenti. Il motore ora parte anche su un PC senza il runtime Visual C++ di Microsoft.\n- Molte piccole correzioni. Prima di ogni aggiornamento avviato dall’app viene fatta una copia dei Suoi dati.\n\nAncora difficile: le attività web su siti che chiedono un CAPTCHA o bloccano i visitatori automatici, per esempio alcune ricerche di voli. In quel caso StarkLLM dice di non aver finito. Inoltre, i collegamenti con Git, Blender, Word ed Excel potrebbero non avviarsi su alcuni PC. Stiamo lavorando a una soluzione.\n\nI Suoi documenti, le chat e l’indice di ricerca restano come sono.\n\n**Dalla 2.0.7 in poi:** Impostazioni › Informazioni su StarkLLM › «Verifica aggiornamenti» › «Scarica e installa».",
  "manual": {
    "nav": "Novità della 2.8.2",
    "h2": "Novità della 2.8.2",
    "intro": "Con StarkLLM 2.8.2 le attività web si attengono alle Sue parole, le scadenze delle Sue lettere vengono calcolate con più affidabilità e la pagina della chat è più ordinata. Tutte le novità della 2.8.1 e delle versioni precedenti (sotto) fanno ancora parte dell’app."
  },
  "features": {
    "inbox": [
      {
        "k": "Scadenze dalle Sue lettere",
        "v": "I termini che decorrono dalla data della lettera, da un acquisto o da un contratto vengono contati da quel giorno."
      }
    ],
    "web-tasks": [
      {
        "k": "Attività web che si attengono alle Sue parole",
        "v": "Prima di prenotare, StarkLLM confronta il giorno e l’ora con la Sua richiesta e non inserisce numeri o nomi che non ha fornito. Se manca qualcosa, StarkLLM chiede una volta e poi dice chiaramente che cosa non è riuscito a fare."
      }
    ],
    "tools": [
      {
        "k": "Restare connessi a n8n",
        "v": "Acceda una volta e resti connesso, anche dopo un riavvio di n8n."
      }
    ]
  }
};
