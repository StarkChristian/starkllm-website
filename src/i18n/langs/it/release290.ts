// StarkLLM 2.9.0 (it): news pill, changelog entry and manual section, written from the release notes of the app
// (RELEASE_NOTES.md) in a shorter form, and the words of the first Mac version (`mac`, src/i18n/release290.ts).
// Nothing of it shows before the GitHub release is 2.9.0 or newer (src/i18n/release281.ts); the Mac download and the
// Mac requirements show only when that release has the Mac disk image.
export default {
  "tag": "Novità in 2.9.0",
  "pill": "StarkLLM per Mac, portoghese, tabelle dai PDF",
  "title": "StarkLLM per Mac, portoghese, tabelle dai PDF, date calcolate",
  "notes": "- **StarkLLM per Mac.** La prima versione per i Mac con chip Apple. Vedere «StarkLLM per Mac» più sotto.\n- **Portoghese.** L’app, la sua guida e il programma di installazione ora parlano portoghese. È l’undicesima lingua.\n- **Tabelle nei PDF.** Una tabella con bordi in un PDF si può vedere come tabella e salvare come file CSV o Excel. Una risposta indica la cella da cui proviene, per esempio «tabella 1, B2». Un PDF aggiunto prima di questa versione deve prima essere letto di nuovo.\n- **Le date si calcolano, non si indovinano.** I giorni tra due date, i giorni che mancano a una data, i giorni lavorativi e le date del calendario persiano li calcola il programma, non il modello di IA.\n- **Computer lenti.** Una risposta che richiede troppo tempo non va più persa: ciò che è stato scritto resta, e StarkLLM Le dice che cosa può fare.\n- **PC piccoli.** Le risposte sui Suoi documenti arrivano prima su un PC con poca memoria e senza scheda grafica.\n- **Le chat lunghe in persiano, in arabo e in altre scritture** conservano le informazioni dell’inizio.\n- **Una lettera, una risposta.** A una domanda su «questa lettera» si risponde solo con quella lettera, non con le altre lettere dell’area di lavoro.\n- **Pulsanti che si spiegano da soli.** Passi il puntatore su un pulsante della casella del messaggio, o lo tenga premuto, e dice che cosa fa.\n- **E-mail salvate.** Un file .eml si può aggiungere come documento. Vengono letti anche i suoi allegati.\n- **Che cosa StarkLLM sa di Lei.** Può vederlo, modificarlo ed eliminarlo, e attivare o disattivare la memoria per ogni area di lavoro. StarkLLM chiede prima di conservare qualcosa di una chat.\n- **Dimensione del testo e caratteri.** Testo dall’85 al 200 per cento e una scelta di caratteri. Uno di essi è più facile da leggere in caso di dislessia.\n- **Le impostazioni in dieci pagine chiare,** con un cestino per gli elementi eliminati.\n- **Voci.** Dettatura nelle Sue lingue e lettura ad alta voce con una voce per ogni lingua.\n- **Questa lettera è falsa?** La domanda se una lettera è phishing o falsa riceve il controllo antitruffa in tutte le lingue.\n- **Backup.** Un’area di lavoro che apre mentre è in corso un backup non rovina più il backup.\n- **Chat lunghe.** Una risposta che girava in tondo ed è stata fermata non viene più copiata nelle risposte successive.\n- **Modelli senza censura.** L’hub dei modelli ha una sezione chiusa tutta sua per i modelli a cui altre persone hanno tolto i rifiuti. Ogni scheda indica l’autore, la licenza e il nostro test. Non vengono mai scelti da soli: è Lei ad aprire la sezione e a decidere. Non sono fatti da StarkLLM, e Lei è responsabile di ciò che fa con le loro risposte. Sono offerti per PC con una scheda grafica da 8 GB o più.\n- **Modelli cloud.** Un modello che funziona sui server di Ollama ha il segno «Cloud», e le sue risposte dicono quale modello le ha scritte.\n- **I Suoi modelli.** Un modello creato da Lei con Ollama non diventa mai da solo il modello di chat. Può sempre sceglierlo nell’hub dei modelli.\n- **Un’etichetta in alto** mostra se StarkLLM è «Connesso», «Offline» o «Riservato».\n- **Presto: installazione con winget e Homebrew.** Dopo la pubblicazione StarkLLM si potrà installare anche dal terminale: con winget su Windows e con Homebrew sul Mac.\n- Altri miglioramenti della sicurezza e molte piccole correzioni.\n\n### StarkLLM per Mac (prima versione)\n\n- **Occorrono:** un Mac con chip Apple (M1 o successivo), macOS 15 o successivo, 8 GB di memoria (meglio 16 GB o più), 15 GB di spazio libero e [Ollama](https://ollama.com), che esegue i modelli di IA. I Mac con Intel non sono supportati.\n- **Installazione:** apra il file .dmg e trascini StarkLLM in Applicazioni. L’app è firmata e controllata da Apple.\n- **I Mac con meno di 20 GB di memoria** ricevono il modello di IA più piccolo con una nuova installazione.\n- **Non ancora sul Mac:** le attività web nella finestra del browser di StarkLLM, il terminale, le connessioni che avviano un programma, la registrazione dell’audio del Mac in una riunione e l’installazione automatica degli aggiornamenti. StarkLLM La avvisa di una nuova versione e apre la pagina di download.\n\n### L’app Android\n\n- **Portoghese.** Anche l’app Android parla portoghese.\n- **Tablet.** In una finestra larga, l’elenco delle chat e la chat aperta stanno uno accanto all’altra. In persiano e in arabo l’elenco è a destra.\n- **Lingua.** Cambiare lingua cambia tutta l’app in una volta. La lingua si può scegliere prima di abbinare il telefono al PC.\n- **Quello che ha scritto resta** quando gira il tablet e quando Android ha chiuso l’app in background.\n- **Una nuova pagina di chat e di avvio.** L’app dice onestamente se il PC è raggiungibile, e si apre anche senza il PC.\n\nLe risposte dipendono dal modello di IA e possono ancora essere sbagliate: verifichi sulla lettera una data o un importo importante.\n\nI documenti, le chat e l’indice di ricerca restano come sono.",
  "manual": {
    "nav": "Novità in 2.9.0",
    "h2": "Novità in 2.9.0",
    "intro": "Con StarkLLM 2.9.0 c’è una prima versione per i Mac con chip Apple, l’app parla portoghese, le tabelle dei PDF si possono vedere e salvare, e le date le calcola il programma invece del modello di IA. Tutte le novità di 2.8.4 (sotto) ne fanno ancora parte."
  },
  "mac": {
    "was": "Mac: in arrivo. La versione per Mac è nell’ultima fase di test e uscirà presto, firmata con il nostro certificato sviluppatore Apple.",
    "now": "Mac: chip Apple (M1 o successivo) con macOS 15 o successivo. I Mac con Intel non sono supportati.",
    "lede": "Gratis per Windows 10 e 11 e per i Mac con chip Apple. I Suoi documenti restano sul Suo computer.",
    "button": "Scarica la v{v} per Mac (.dmg)",
    "h": "StarkLLM per Mac (prima versione)",
    "os": "macOS {v} o successivo",
    "chip": [
      "Processore",
      "Chip Apple (M1 o successivo). I Mac con Intel non sono supportati."
    ],
    "ollama": [
      "Occorre anche",
      "Ollama, che esegue i modelli di IA (ollama.com)"
    ],
    "install": "Installazione sul Mac: apra il file .dmg e trascini StarkLLM in Applicazioni. L’app è firmata e controllata da Apple.",
    "notYet": "Non ancora sul Mac: le attività web nella finestra del browser di StarkLLM, il terminale, le connessioni che avviano un programma, la registrazione dell’audio del Mac in una riunione e l’installazione automatica degli aggiornamenti. StarkLLM La avvisa di una nuova versione e apre la pagina di download.",
    "size": "Dimensione del file per Mac",
    "file": "immagine disco per Mac",
    "verify": "Verifichi nel Terminale sul Mac:",
    "terminal": "Sul Mac, installi StarkLLM con il file .dmg della pagina di download.",
    "desc": "Scarichi StarkLLM {v} per Windows e Mac: un assistente IA gratuito e open source che risponde a partire dai Suoi documenti. Installer e SHA-256.",
    "winButton": "Scarica la v{v} per Windows (.exe)",
    "termText": "Una riga nel Terminale scarica l’ultima versione da GitHub, ne controlla la somma SHA-256, la firma Apple e il controllo di Apple, e solo allora copia StarkLLM in Applicazioni.",
    "swap": [
      [
        "Windows 10 e 11, 64 bit.",
        "Windows e Mac."
      ],
      [
        "· Windows 10 e 11 ·",
        "· Windows e Mac ·"
      ]
    ],
    "featuresNote": "Le attività web e il terminale non sono ancora sul Mac.",
    "metaSwap": [
      "PC Windows",
      "PC Windows o sul Suo Mac"
    ],
    "faqQ": "Esiste una versione per Mac?",
    "heroMac": "Download per Mac",
    "heroAny": "Download gratuito",
    "metaMac": "Mac con chip Apple"
  }
};
