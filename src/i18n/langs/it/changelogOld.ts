// StarkLLM 2.0.0 to 2.7.0 (it): short changelog entries in simple words, written from the release notes of the app.
// English source: the full release notes (src/data/RELEASE_NOTES.md). Used by translatedNotes() in src/i18n/release281.ts.
export default {
  "2.7.0": {
    "title": "Arabo, persiano, cinese e giapponese, un nuovo aspetto e installazione dal terminale",
    "notes": "- **Quattro nuove lingue dell’app.** Arabo, persiano, cinese e giapponese. Arabo e persiano si leggono da destra a sinistra.\n- **Lettere in queste lingue.** Anche date, importi, mittenti e scadenze vengono letti da queste lettere.\n- **Date persiane.** L’interfaccia in persiano mostra le date dell’egira solare, con la data gregoriana accanto a ogni scadenza.\n- **Un nuovo logo e nuovi colori.**\n- **Installazione dal terminale** su Windows, con uno SHA-256 verificato.\n- **Chat e strumenti.** Una casella di scrittura più semplice con un solo «+». Uno strumento parte solo dopo che Lei ha fatto clic su «Conferma ed esegui».\n\nDa sapere: nelle foto di lettere in queste quattro lingue la data della lettera può essere scambiata per una scadenza. Confronti le date con la carta."
  },
  "2.6.1": {
    "title": "Avvisi più chiari, i totali giusti, temi chiari più leggibili",
    "notes": "- **Etichette più calme.** Una lettera con una nota rivolta agli assistenti IA riceve una nota tranquilla «da verificare prima di pagare». Le lettere con veri segni di truffa mantengono l’avviso rosso.\n- **Il totale giusto.** La posta in arrivo mostra prima il totale di una fattura. Un prezzo per unità non viene più scambiato per l’importo da pagare.\n- **Niente lunghe attese.** Quando l’IA del Suo PC è occupata, una domanda non resta più bloccata per minuti.\n- **I temi chiari** sono più facili da leggere."
  },
  "2.6.0": {
    "title": "Il Suo telefono, anche lontano da casa",
    "notes": "- **Il telefono lontano da casa.** Se lo attiva, l’app Android raggiunge il Suo PC da qualsiasi rete. Domande, risposte e documenti sono cifrati da un capo all’altro. Il relay in mezzo non può leggerli. Spento per impostazione predefinita.\n- **Il browser delle attività web** ha una barra degli indirizzi e i pulsanti di un normale browser.\n- **Risposte di cui fidarsi di più.** Le attività web non aggiungono orari di apertura, prezzi o numeri di telefono che nessuna pagina mostrava.\n- **Ricerca web.** Se un motore di ricerca non risponde, si interroga il successivo."
  },
  "2.5.0": {
    "title": "StarkLLM svolge compiti per Lei, sul web e nei Suoi file",
    "notes": "- **Attività web.** StarkLLM apre una finestra del browser tutta sua e svolge un compito sui siti web, per esempio trovare un volo economico. Lei vede ogni passo. Chiede prima di comprare, prenotare, pagare, inviare o eliminare qualsiasi cosa. Accessi e pagamenti restano sempre Suoi.\n- **Terminale: aiuto con il codice.** In una cartella di progetto che sceglie Lei, StarkLLM legge e modifica file ed esegue comandi. Lei vede prima ogni modifica, e ogni comando parte solo dopo il Suo sì.\n- **Chiedere di un’immagine.** Incolli uno screenshot o una foto, e un modello sul Suo PC risponde.\n- **Registrazioni come documenti.** Riunioni e note vocali vengono trascritte sul Suo PC, poi può fare domande su di esse.\n- **Confrontare due modelli**, e salvare una chat come Word o PDF.\n- **I Suoi server di strumenti (MCP)**, con ogni strumento spento finché non lo accende.\n\nLe attività web e il Terminale funzionano meglio con un modello più grande (14B o più)."
  },
  "2.4.0": {
    "title": "Il Suo telefono si unisce (anteprima)",
    "notes": "- **Il Suo telefono Android (anteprima).** Colleghi l’app StarkLLM per Android al Suo PC con un codice QR. Faccia domande sui Suoi documenti, invii foto di lettere e veda le Sue scadenze dal telefono. Documenti e modello di IA restano sul PC. Il telefono si collega solo nella Sua rete di casa, in modo cifrato. Spento per impostazione predefinita.\n- **Un primo avvio più tranquillo.** Le prime due domande non compaiono più nello stesso momento.\n\nQuesta versione non è stata pubblicata da sola. Fa parte della 2.5.0."
  },
  "2.3.0": {
    "title": "Libri interi, e-book e risposte più veloci su più PC",
    "notes": "- **Domande su un intero documento.** Per i documenti grandi StarkLLM scrive brevi riassunti in background, capitolo per capitolo. Così può rispondere a «Come finisce il libro?». Lavora piano e con delicatezza, così un portatile non si scalda.\n- **E-book e presentazioni.** I libri EPUB e i file PowerPoint si possono leggere. Gli e-book protetti dalla copia vengono rifiutati con un messaggio chiaro.\n- **Più veloce sui PC senza scheda NVIDIA.** Anche la grafica integrata del PC viene usata per l’IA.\n- **Risposte più facili da controllare.** Le fonti elencano solo i documenti usati da una risposta."
  },
  "2.2.1": {
    "title": "Docker non serve più",
    "notes": "- **Docker Desktop non serve più.** StarkLLM porta il proprio motore nel programma di installazione. Si installa, si avvia, fatto. Solo i modelli di IA vengono scaricati al primo avvio.\n- **Le installazioni esistenti passano da sole.** Le Sue chat, i Suoi documenti e le Sue impostazioni restano come sono.\n- **Il testo nelle foto e nelle scansioni** si legge anche senza Docker.\n- **Le lettere tedesche si leggono meglio.**\n\nLa 2.2.0 non è stata pubblicata. La 2.2.1 contiene tutto."
  },
  "2.1.2": {
    "title": "Firmato dall’editore, dati protetti, scadenze, più lingue",
    "notes": "- **Firmato.** Programma di installazione e app sono firmati. Windows mostra il nome dell’editore invece di «editore sconosciuto».\n- **Protezione dei dati a riposo (facoltativa).** I Suoi documenti e le Sue chat possono essere salvati cifrati sul disco.\n- **Backup cifrato.** Un file di backup che può conservare dove vuole, anche ogni settimana e in automatico.\n- **Scadenze.** Un elenco di ogni scadenza e data di pagamento trovata nelle Sue lettere, con promemoria e un file per il calendario.\n- **Una privacy che si può verificare.** Un elenco di ogni connessione che fa l’app e un interruttore «Completamente offline».\n- **Più lingue:** spagnolo, francese, italiano e turco.\n- **Lucy, il robot assistente**, Le mostra l’app al primo avvio.\n\nLe 2.1.0 e 2.1.1 non sono state pubblicate. La 2.1.2 contiene tutto."
  },
  "2.0.15": {
    "title": "Posta in arrivo: cosa c’è in ogni lettera, pratiche per mittente",
    "notes": "- **Posta in arrivo.** Per ogni lettera StarkLLM legge il tipo, il mittente, la data, i numeri di riferimento, gli importi e le scadenze. Faccia clic su un valore e la lettera si apre a quella riga.\n- **Pratiche.** Le lettere dello stesso mittente vengono raggruppate, con la scadenza più vicina per prima.\n- **Aggiornamenti senza richiesta di amministratore.** Se Windows trattiene una nuova versione, StarkLLM riprova più tardi."
  },
  "2.0.14": {
    "title": "Le Sue lettere a colpo d’occhio: scadenze, foto di lettere, fonti verificabili",
    "notes": "- **Pagina iniziale.** I Suoi documenti più recenti e le scadenze e i pagamenti trovati al loro interno.\n- **Foto e scansioni di lettere** vengono lette sul Suo PC.\n- **Fonti verificabili.** Faccia clic su una fonte per vedere le parole esatte su cui si basa una risposta.\n- **Avvisi per le lettere false.** Un riquadro rosso avverte dei segni di una truffa.\n- **Un primo avvio semplice**, senza schermata dell’account."
  },
  "2.0.13": {
    "title": "Risposte più sicure, etichette IA, avanzamento degli aggiornamenti",
    "notes": "- **Risposte più sicure.** Miglioramenti di sicurezza nel modo in cui si mostrano le risposte.\n- **I contenuti creati dall’IA sono contrassegnati**, anche nell’audio salvato e nei file di Studio.\n- **Un avviso per un Ollama vecchio** che va aggiornato.\n- **Gli aggiornamenti mostrano l’avanzamento** in percentuale.\n- **Niente più versione portatile.** Usi il programma di installazione; i Suoi dati restano dove sono."
  },
  "2.0.12": {
    "title": "Studio legge i Suoi documenti, il modello giusto nelle Impostazioni, i temi chiari davvero chiari ovunque",
    "notes": "- **Studio** legge correttamente le immagini e i file Word o Excel.\n- **Impostazioni › Modello** mostra il modello che la chat usa davvero.\n- **I temi chiari** sono chiari ovunque.\n- **Più parti dell’interfaccia in tedesco.**"
  },
  "2.0.11": {
    "title": "Niente più arresti anomali nei messaggi e nei temi, lettere lunghe lette per intero, cinque nuovi temi",
    "notes": "- **Risolti arresti anomali** in alcuni messaggi e nell’elenco dei temi.\n- **Le lettere lunghe si leggono per intero**, così la fine non va persa.\n- **Un messaggio chiaro quando Ollama non è in esecuzione.**\n- **La ricerca funziona offline.**\n- **Cinque nuovi temi** con motivi."
  },
  "2.0.10": {
    "title": "Il programma di installazione non si ferma più all’inizio, interfaccia in tedesco",
    "notes": "- **Il programma di installazione funziona.** Prima, alcune prime installazioni si fermavano dopo due secondi senza alcun messaggio.\n- **StarkLLM parla tedesco.** Anche l’intera interfaccia è in tedesco."
  },
  "2.0.9": {
    "title": "Aggiornamenti che non si fermano, prezzi onesti, aggiornamenti del motore più sicuri",
    "notes": "- **Gli aggiornamenti non si fermano più** su Windows 11 con Smart App Control.\n- **Ritorno al vecchio motore** se uno nuovo non si avvia.\n- **I prezzi di mercato sono veri o non vengono mostrati.** Niente più prezzi di esempio.\n- **Un solo formato di data e di numero**, quello dell’interfaccia."
  },
  "2.0.8": {
    "title": "Installare Ollama dall’interno dell’app, vero avanzamento del download",
    "notes": "- **Ollama viene installato per Lei** se manca, dopo il controllo della sua firma.\n- **Vero avanzamento del download**, con percentuale e dimensione."
  },
  "2.0.7": {
    "title": "Primo avvio più veloce, nessuna registrazione",
    "notes": "- **Primo avvio più veloce.** Il motore viene scaricato invece di essere costruito sul Suo PC.\n- **Nessuna registrazione sul Suo PC.** L’app si apre direttamente.\n- **Il primo aggiornamento dall’interno dell’app.**"
  },
  "2.0.6": {
    "title": "Aggiornamenti dall’interno dell’app e i modelli che ha già",
    "notes": "- **Aggiornamenti dall’interno dell’app** con «Scarica e installa». Non si scarica nulla senza il Suo clic.\n- **I modelli che ha già vengono usati** se vanno bene per il Suo PC.\n- **Gli orari sono mostrati nell’ora locale.**\n- **Le fonti elencano solo i file citati da una risposta.**"
  },
  "2.0.5": {
    "title": "Il motore si avvia con l’attuale Docker Desktop su Windows",
    "notes": "- **Il primo avvio funziona** con l’attuale Docker Desktop.\n- **Si possono aggiungere immagini a un’area di lavoro.**\n- **Una nuova versione aggiorna anche il motore.**"
  },
  "2.0.4": {
    "title": "Vede cosa va online; gli aggiornamenti Le arrivano",
    "notes": "- **Vede quando una domanda lascia il Suo PC**, per esempio verso un modello nel cloud o verso la ricerca web.\n- **Le nuove versioni Le arrivano**, se consente il controllo una volta.\n- **Più tipi di file** si possono aggiungere dalla chat, anche trascinandoli sulla finestra."
  },
  "2.0.3": {
    "title": "Risposte dai modelli che ragionano, file CSV, fonti",
    "notes": "- **I modelli che ragionano rispondono di nuovo** (per esempio qwen3).\n- **I file CSV e di testo da Excel** vengono letti correttamente.\n- **Le fonti mostrano il vero nome del file.**"
  },
  "2.0.2": {
    "title": "Correzioni del primo avvio",
    "notes": "- **La chat funziona subito dopo l’installazione.**\n- **Una pagina iniziale più chiara** quando manca un modello."
  },
  "2.0.1": {
    "title": "L’app per il desktop avvia il proprio motore; correzioni di affidabilità, privacy e sicurezza",
    "notes": "- **L’app funziona su un PC nuovo.** Porta con sé il motore e avvia tutto ciò che le serve.\n- **Messaggi chiari** quando manca qualcosa, con cosa fare.\n- **Privacy:** i prezzi di mercato in tempo reale restano spenti finché non li accende.\n- **Molte correzioni** di affidabilità e sicurezza."
  },
  "2.0.0": {
    "title": "Un’app per il desktop tutta sua",
    "notes": "- **StarkLLM è un’app per Windows** con una finestra propria, invece di una pagina nel browser.\n- **Cartelle per le chat** per tenere in ordine le Sue chat.\n- **Esportare una chat** come Markdown, JSON, HTML o testo.\n- **Otto temi** tra cui scegliere."
  }
};
