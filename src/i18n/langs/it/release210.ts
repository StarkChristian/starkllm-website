// StarkLLM 2.10 (it): news pill, manual section, help note, three new help problems and feature points, written from
// the merged changes since 2.9.2 and the app's own help (frontend/help/en). The changelog entry (title, notes) comes
// with the release notes. Nothing of it shows before the GitHub release is 2.10.0 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novità della 2.10",
  "pill": "Parli con StarkLLM, traduca le lettere, compili i moduli",
  "manual": {
    "nav": "Novità della 2.10",
    "h2": "Novità della 2.10",
    "intro": "Con StarkLLM 2.10 può parlare con StarkLLM e ascoltare la risposta, leggere una lettera accanto alla traduzione nella Sua lingua, farsi aiutare con un modulo PDF e scansionare una lettera direttamente nella posta in arrivo. Tutte le novità della 2.9 (qui sotto) ne fanno ancora parte.",
    "list": "- **Parla.** Tenga premuto un pulsante, parli e ascolti la risposta. La Sua voce viene trascritta sul Suo computer e non viene conservata. StarkLLM dice sempre che la sua voce è una voce di IA.\n- **Tradurre una lettera.** Nell’anteprima, **Traduci** mostra la lettera e una traduzione in parole semplici una accanto all’altra, paragrafo per paragrafo. Traduce solo un modello sul Suo computer. Fa fede l’originale.\n- **Moduli PDF.** StarkLLM elenca le caselle di un modulo e spiega ognuna con **Cosa scrivo qui?**. **Compila** propone solo ciò che sa dalla Sua memoria e dice da dove viene. Poi salvi o stampi il modulo.\n- **Scansionare una lettera.** In **Posta in arrivo**, uno scanner della Sua rete domestica scansiona direttamente in StarkLLM. Tutte le pagine diventano un solo PDF.\n- **Chat temporanea.** Una chat che non viene salvata né ricordata. Scompare quando la chiude.\n- **Tornare indietro in una chat.** **Tornare fino a qui** toglie i messaggi successivi, e **Nuova chat da qui** inizia una nuova chat da quel punto. I messaggi tolti vanno nel cestino.\n- **Blocca StarkLLM con Windows Hello.** Disattivato in modo predefinito. Mentre StarkLLM è bloccato, le Sue chat restano nascoste e il Suo telefono non può usarlo.\n- **Scadenze come calendario.** Le scadenze si possono vedere come elenco o come calendario, in persiano con il calendario persiano.\n- **Una domanda prima di inviare segreti.** Quando un messaggio sembra una password, un PIN, un codice, un numero di carta o un IBAN, StarkLLM chiede prima di inviarlo."
  },
  "help": "Novità della 2.10: Parla, la traduzione di una lettera, i moduli PDF, il pulsante di scansione nella posta in arrivo, la chat temporanea e il blocco con Windows Hello. Il centro assistenza nell’app (F1) spiega ognuna di queste funzioni.",
  "problems": {
    "h": "Novità della 2.10",
    "items": [
      {
        "q": "29. Parla non mi sente, o non sento nessuna risposta",
        "cause": "Parla ha bisogno del microfono, di un modello vocale sul Suo computer e di una voce per la lingua della risposta. Senza una voce per quella lingua, la risposta viene solo scritta.",
        "fix": [
          "Consenta il microfono a StarkLLM nelle impostazioni di Windows (Privacy > Microfono) o, su un Mac, nelle Impostazioni di Sistema (Privacy e sicurezza > Microfono).",
          "Tenga premuto il pulsante per tutto il tempo in cui parla, oppure attivi «Tocca per iniziare e finire». Una pressione troppo breve viene ignorata.",
          "Controlli che «Leggi le risposte ad alta voce» sia attivo. Aggiunga una voce in Impostazioni > Aspetto e lingua > Lingue.",
          "Se la voce si interrompe da sola, usi le cuffie o disattivi «Interrompere parlando»."
        ]
      },
      {
        "q": "30. «Nessuno scanner trovato»",
        "cause": "Lo scanner e il computer devono essere nella stessa rete domestica, e l’interruttore della privacy deve essere su «Connesso». Alcuni scanner non rispondono alla ricerca.",
        "fix": [
          "Accenda lo scanner e lo risvegli. Controlli che non sia in una rete ospiti.",
          "Porti l’interruttore della privacy in alto su «Connesso».",
          "Scriva l’indirizzo dello scanner (per esempio 192.168.1.40) e scelga «Aggiungi scanner». L’indirizzo si trova sul display dello scanner o nell’elenco dei dispositivi del Suo router.",
          "Se il Suo scanner non può scansionare attraverso la rete, lo faccia salvare in una cartella e aggiunga quella cartella in Impostazioni > Documenti e lettere > Lettere da una cartella."
        ]
      },
      {
        "q": "31. «Per tradurre serve un modello che funzioni su questo computer»",
        "cause": "StarkLLM traduce una lettera solo con un modello di IA sul Suo computer, mai con un modello cloud.",
        "fix": [
          "Scelga nell’Hub dei modelli un modello che funzioni su questo computer, poi prema di nuovo «Traduci».",
          "Una lettera molto lunga viene tradotta a parti. «Ferma» la interrompe; ciò che è già tradotto resta."
        ]
      }
    ]
  },
  "features": {
    "documents": [
      {
        "k": "Tradurre una lettera",
        "v": "Prema «Traduci» nell’anteprima: la lettera e una traduzione in parole semplici stanno una accanto all’altra, paragrafo per paragrafo. Importi, date e IBAN vengono confrontati con l’originale. Traduce solo un modello sul Suo computer, e fa fede l’originale."
      },
      {
        "k": "Moduli PDF",
        "v": "StarkLLM elenca le caselle di un modulo PDF e spiega ognuna in parole semplici con «Cosa scrivo qui?». «Compila» propone solo ciò che sa dalla Sua memoria e dice da dove viene. I numeri fiscali, d’identità e bancari li scrive Lei. Poi salvi o stampi il modulo."
      },
      {
        "k": "Tornare indietro in una chat",
        "v": "«Tornare fino a qui» toglie da una chat i messaggi successivi, e «Nuova chat da qui» inizia una nuova chat da quel punto. I messaggi tolti vanno nel cestino e si possono recuperare."
      }
    ],
    "privacy-switch": [
      {
        "k": "Chat temporanea",
        "v": "Per una domanda di cui non deve restare nulla: una chat temporanea non viene salvata, non viene ricordata e non si trova nella ricerca. Scompare quando la chiude."
      },
      {
        "k": "Blocco con Windows Hello",
        "v": "Disattivato in modo predefinito. StarkLLM chiede Windows Hello all’avvio e dopo un’assenza. Fino ad allora le Sue chat restano nascoste e il Suo telefono non può usare StarkLLM. Il blocco nasconde StarkLLM; non cifra nulla."
      }
    ],
    "inbox": [
      {
        "k": "Scadenze come calendario",
        "v": "Veda le scadenze come elenco o come calendario. In persiano il calendario usa i mesi persiani."
      },
      {
        "k": "Una scheda per ogni scadenza",
        "v": "La pagina iniziale mostra una scheda per ogni scadenza in arrivo, con un pulsante «Fatto»."
      }
    ],
    "safety": [
      {
        "k": "Una domanda prima di inviare segreti",
        "v": "Quando un messaggio sembra una password, un PIN, un codice, un numero di carta o un IBAN, StarkLLM chiede prima di inviarlo."
      }
    ],
    "scans": [
      {
        "k": "Scansionare una lettera",
        "v": "In Posta in arrivo, uno scanner della Sua rete domestica scansiona direttamente in StarkLLM, senza driver da installare. Tutte le pagine diventano un solo PDF. L’interruttore della privacy deve essere su «Connesso», e le pagine vanno solo dallo scanner al Suo computer."
      }
    ],
    "voice": [
      {
        "k": "Parla",
        "v": "Tenga premuto un pulsante, parli e ascolti la risposta. La Sua voce viene trascritta sul Suo computer e non viene conservata. Può fermare la voce con Esc o parlando. StarkLLM dice sempre che la sua voce è una voce di IA, non di una persona."
      }
    ]
  }
};
