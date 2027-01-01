// StarkLLM 2.10 (it): news pill, manual section, help note, three new help problems and feature points, written from
// the merged changes since 2.9.2 and the app's own help (frontend/help/en), and the changelog entry
// (title, notes) from the release notes (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.10.0 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novità della 2.10",
  "pill": "Parli con StarkLLM, traduca le lettere, compili i moduli",
  "title": "Parli con StarkLLM, torni indietro in una chat, e una casella del messaggio che prima chiede",
  "notes": "- **Parla.** Tenga premuto un pulsante, parli e ascolti la risposta. StarkLLM scrive ciò che Lei ha detto, lo mostra per un momento così può annullare, e legge la risposta ad alta voce mentre viene scritta. Può fermare la voce parlando. All’inizio StarkLLM dice che è un’IA, e il pannello mostra «Voce computerizzata» mentre parla. Parla legge la stessa risposta della chat, con ogni numero così come è scritto. Funziona anche con la tastiera e con un lettore di schermo. La voce funziona sul Suo computer.\n- **Tornare indietro in una chat.** «Tornare fino a qui» sposta i messaggi successivi nel cestino, e «Annulla» li riporta. «Nuova chat da qui» copia la chat fino a un messaggio e prosegue da lì.\n- **Chat temporanea.** Una chat che non viene salvata. Non è in nessun elenco, ricerca o backup, non legge e non scrive mai nella memoria, e viene rimossa definitivamente quando la chiude.\n- **Una password nella chat.** Quando un messaggio contiene una password, un PIN, un codice o un numero di carta, la casella del messaggio chiede prima di inviarlo. «Ricorda questo» chiede prima di conservare un testo del genere. Un IBAN non ferma un messaggio, e non viene mai conservato in memoria.\n- **Scansionare da uno scanner di rete.** StarkLLM trova uno scanner nella Sua rete domestica (eSCL), lo controlla e scansiona una lettera direttamente nella posta in arrivo. Uno scanner salvato si può rimuovere. Più pagine diventano un solo PDF. I testi dello scanner sono più semplici, in tutte le lingue.\n- **Telefono: una lettera di più pagine.** Il computer può trasformare le foto di una lettera in un solo PDF. Le app per telefono lo useranno in una versione successiva.\n- **Telefono: la lettera giusta.** A una domanda dal telefono si risponde in base alla lettera che ha appena inviato o mostrato, non a un’altra. Vale anche quando allega una lettera in una chat o la fotografa lì, e quando arrivano insieme diverse lettere nuove.\n- **Telefono: altro.** Il telefono mostra le scadenze e i suggerimenti dei prossimi 30 giorni, e i promemoria arrivano anche quando il computer è spento. Un nuovo telefono viene associato solo dopo che Lei ha premuto «Consenti» sul computer, e il telefono e il computer mostrano le stesse sei cifre. Il certificato del computer si rinnova senza associare di nuovo. Fuori casa, «Non raggiungibile» compare entro 15 secondi e dice perché.\n- **Parla: un microfono senza suono.** Se il microfono non si apre o non dà alcun suono, Parla ora chiude il turno con un messaggio invece di aspettare. Se ha lasciato il pulsante prima che il microfono fosse aperto, il pannello dice perché.\n- **Parla: un modello vocale che fa molti errori.** Prima del Suo primo turno, Parla dice quando il modello vocale fa molti errori nella Sua lingua (persiano, arabo e ora hindi). Un modello migliore è a un clic (**Scarica**). Viene scaricato solo se Lei dice di sì.\n- **Telefono: scansionare il codice.** La fotocamera di Android legge più facilmente il codice di associazione, e dopo 10 secondi senza risultato l’app dice cosa provare: abbassare la luminosità dello schermo del computer, oppure chiudere la fotocamera e incollare il link. Se il computer non ha accettato il telefono, **Scansiona di nuovo** riapre la fotocamera. La fotocamera si apre solo quando Lei tocca, non da sola.\n- **Telefono: la fotocamera dell’iPhone per il codice.** La fotocamera dell’iPhone mette a fuoco il centro dell’immagine, ingrandisce un poco così non deve tenere il telefono tanto vicino, e misura la luce sul codice. Dopo 10 secondi senza risultato, la pagina dice cosa provare: mostrare tutto il codice, a circa 30 cm di distanza, abbassare la luminosità dello schermo del computer, oppure incollare il link.\n- **Avvisi prima delle scadenze.** La pagina iniziale mostra una scheda per ogni scadenza, con un pulsante «Fatto». StarkLLM segnala anche l’ultimo giorno per disdire un contratto e conta i giorni lavorativi prima dell’ultima fase. Può riattivare i suggerimenti per una singola lettera dall’elenco delle scadenze.\n- **Un calendario delle scadenze.** Le scadenze si possono vedere come elenco o come calendario. Il calendario torna indietro fino a due mesi. In persiano si usa il calendario solare dell’Egira.\n- **Correzioni a «Ricorda questo».** Un ricordo salvato mantiene lo spazio di lavoro e la chat del suo messaggio, anche se apre un’altra chat prima di salvarlo. Quando la memoria è disattivata, «Ricorda questo» lo dice e propone di attivarla. In un nuovo spazio di lavoro la memoria è disattivata finché Lei non la attiva.\n- **Scontrini e date.** Uno scontrino che è da solo su uno scanner viene letto una seconda volta con un leggero aumento del contrasto, e StarkLLM vi trova molti più dati. Una data che inizia con l’anno e non ha un mese al centro, come 1305/21/06, viene indicata come difficile da leggere. Le righe accanto a un logo pieno vengono lette, così il mittente non va più perso. Nei test di lettura ci sono più lettere in francese, spagnolo, italiano, cinese e giapponese, e scontrini di negozi.\n- **Risposte più veloci sui computer piccoli.** Un computer piccolo tiene caricato il modello di chat tra una domanda e l’altra, fa una sola ricerca per domanda per documenti, ricordi e chat precedenti, e riutilizza la chat per le richieste secondarie. Il riassunto della chat viene fatto prima della risposta. Molte richieste insieme non si aspettano più a vicenda. Se un modello non dice nulla per dieci minuti mentre si carica, la pagina si ferma e lo dice.\n- **Il modello adatto alla Sua lingua.** StarkLLM risponde con il modello di IA sul Suo computer che scrive meglio la lingua del Suo messaggio. Sceglie solo tra i modelli già presenti e non scarica nulla. Un interruttore nelle impostazioni lo disattiva, e un modello che ha scelto Lei resta. Un consiglio che compare una sola volta indica un modello migliore non installato. Le nuove installazioni sui computer piccoli ricevono un modello che scrive meglio l’arabo e il giapponese.\n- **Tradurre una lettera.** L’originale e una traduzione in parole semplici stanno uno accanto all’altra. StarkLLM controlla importi, date e nomi in ogni paragrafo.\n- **Moduli PDF.** StarkLLM mostra le caselle di un modulo PDF e spiega «Cosa scrivo qui?». I dati che conosce riempiono le caselle, e può stampare il modulo compilato.\n- **Bloccare StarkLLM.** L’app può chiedere Windows Hello (Touch ID su un Mac) all’avvio e dopo che Lei si è assentato. È disattivato in modo predefinito. Se Windows Hello non si può usare affatto (rimosso, disattivato o non funzionante), la pagina di blocco dice che StarkLLM si apre anche dopo che Lei ha bloccato il computer (tasto Windows + L) e ha effettuato di nuovo l’accesso a Windows.\n- **Nuove lingue.** Russo, hindi e indonesiano, nell’app, nella guida e su Android. Android parla anche il portoghese del Portogallo, e dieci testi che mostravano ancora parole brasiliane ora sono in portoghese del Portogallo.\n- **Dire «computer», non «PC».** L’app, le app per telefono e la guida ora dicono «computer». La riga sulla privacy dice: «StarkLLM non invia nulla finché Lei non attiva una funzione online.»\n- **Segnala questa risposta.** Può segnalare una risposta dal computer e da Android. La segnalazione resta sul computer.\n- **Guida.** «Cos'altro posso fare?» nel centro assistenza rimanda alle attività web, a n8n e al Suo telefono. Nuove pagine di aiuto su Parla, la tastiera e il lettore di schermo, i moduli, la memoria, la chat temporanea, la scansione, le domande sul terminale e le versioni di n8n. Una pagina «Novità di StarkLLM 2.10» elenca le modifiche in parole semplici.\n- **Connessioni.** Una pagina con un elenco controllato: ogni voce mostra le sue piattaforme. Paperless-ngx, Nextcloud e Ora sono nuovi, e si possono installare MarkItDown e Docling. Uno strumento riceve solo i file nelle cartelle che ha scelto. Ogni installazione prima chiede a Lei. Un Nextcloud su internet ha bisogno di https.\n- **Domande prima dei passi.** Le attività web e gli strumenti usano un’unica scheda di conferma per i passi rischiosi. La domanda su un comando del terminale mostra il comando stesso, le sue parti e i caratteri nascosti. «Consenti per questa attività» è offerto solo per i comandi che si limitano a guardare un progetto Git. Le attività web sono più prudenti con le pagine web.\n- **n8n.** StarkLLM Le chiede di usare una versione attuale di n8n e di tenerla aggiornata.\n- **Risposte migliori.** Una risposta che va storta ha un altro tentativo mirato. Una risposta su una lettera truffa non consiglia mai ciò che la lettera chiede. Un importo viene solo dalla lettera di cui ha chiesto, e il nome breve di un ufficio trova il suo nome completo. Gli importi seguono la lingua dell’app. A un’opinione su StarkLLM si risponde in base ai suoi stessi dati, senza ricerca sul web. Le parole dell’oggetto in persiano e in arabo danno il nome alla lettera.\n- **Chat lunghe.** Le Sue istruzioni permanenti restano sullo sfondo e non vengono ripetute nelle risposte.\n- **Date in russo e hindi.** Nelle lettere in russo e hindi si legge prima il giorno, come nella maggior parte d’Europa.\n- **Un arresto improvviso durante un aggiornamento.** Se il computer si ferma nel mezzo di una scrittura, StarkLLM poi si avvia comunque. La copia dei Suoi dati che viene fatta prima di un aggiornamento è scritta prima con un nome temporaneo, così una copia rimasta a metà non sembra mai una copia finita.\n- **Un avvio più veloce.** Il motore di StarkLLM si avvia circa 3,5 secondi più velocemente, perché i suoi controlli più grandi per le lettere truffa vengono preparati solo quando la prima lettera ne ha bisogno.\n- **Database occupato.** Quando un’altra parte di StarkLLM sta salvando, una richiesta ora aspetta fino a 30 secondi invece di fallire dopo 5.\n- **Mac: niente più blocchi.** Una domanda di macOS sul Portachiavi non blocca più StarkLLM.\n- **Mac: i telefoni restano associati.** Se alla domanda del Portachiavi non ha ancora risposto, o risponde «Non consentire», StarkLLM conserva il certificato del collegamento con il telefono. I Suoi telefoni restano associati e non devono essere associati di nuovo.\n- **Elimina per sempre.** I dati che elimina per sempre vengono sovrascritti nel database, non solo segnati come spazio libero. Il primo avvio dopo l’aggiornamento riscrive il database una volta, dopo averne fatto una copia e solo se c’è abbastanza spazio libero sul disco. La schermata di avvio lo dice, e possono volerci alcuni minuti. In un’area di lavoro condivisa, l’attività mostra «un documento eliminato» al posto del nome di un documento che ha eliminato per sempre. Se la riscrittura non riesce, per esempio perché non c’è spazio, viene tentata ancora una volta una settimana dopo e non a ogni avvio, e la copia fatta per questo non sostituisce mai la copia fatta prima di un aggiornamento.\n- **29 febbraio.** Una frase sul 29 febbraio senza anno, per esempio sugli anni bisestili, non riceve più una riga di correzione sbagliata.\n- **Parla: le prime parole restano.** Quando parla sopra la voce, le prime parole che dice non vanno più perse: vengono inviate con il resto del Suo turno.\n- **Parla: la pausa.** «Invia quando smetto di parlare» aspetta 1,2 secondi di silenzio in tutte le lingue, così una pausa per pensare non invia più il Suo turno troppo presto.\n- **Moduli PDF: le Sue caselle restano.** I valori che ha scritto restano quando usa «Torna alle caselle» e poi rientra. «Salva copia compilata» risponde subito, anche su un computer lento.\n- **Telefono: il codice si legge meglio.** Il codice di associazione in Impostazioni → Telefono è più grande e sta su un bordo bianco, anche nel tema scuro.\n- **Telefono: fuori e di ritorno.** Un’app aperta sul telefono si accorge entro circa 15 secondi che il computer se n’è andato o è tornato. Se il computer ha rimosso il telefono, l’app dice che non è più associato.\n- **Telefono: un documento in una chat.** Su Android, un documento che allega in una chat compare come una piccola etichetta sopra la casella del messaggio finché non è arrivata la risposta. Sull’iPhone va con la Sua prossima domanda, come su Android.\n- **iPhone: testi riletti.** Sono stati corretti 26 testi dell’app per iPhone in spagnolo, francese, italiano, turco, arabo, persiano, cinese e giapponese, per esempio nomi di pulsanti e impostazioni che erano diversi da quelli dell’app.\n- **iPhone: VoiceOver e testo grande.** VoiceOver legge il mese di una data come una parola. Con il testo grande, Lucy e il puntino di una scadenza si ingrandiscono, e i titoli delle chat non vengono tagliati.\n- **Segnala questa risposta, sul telefono.** Una segnalazione fatta o ritirata sul telefono compare entro circa 20 secondi nella chat aperta sul computer.\n- **Menu.** I menu sotto la prima risposta stanno sopra i pulsanti accanto alla chat.\n- **Il registro non nomina nessun documento.** Il registro del motore indica un documento solo con un numero, non con il suo nome. Il registro del motore senza Docker conserva solo i suoi ultimi tre avvii.\n- **Computer piccoli: il riassunto aspetta.** Su un computer piccolo, il riassunto di una chat lunga viene fatto quando la chat è ferma, così non compete più con la Sua prossima domanda.\n- **Russo, hindi e indonesiano: la casella del messaggio chiede prima.** Il controllo prima che un PIN, un codice monouso o una password vengano inviati o salvati ora conosce le parole per questi in russo, hindi e indonesiano.\n- **Telefono: una rete pubblica.** Quando Windows indica la Sua rete di casa come «Pubblica», Impostazioni → Telefono offre un pulsante che apre le impostazioni di rete di Windows. StarkLLM lì non cambia nulla da sé.\n- **Android: più facile da toccare.** Ogni pulsante dell’app Android ha almeno 48 dp da toccare, anche quando la visualizzazione è ingrandita. L’aspetto resta com’era.\n- **Telefono: foto di una lettera.** Una lettera con diverse foto dal telefono non viene più rifiutata dal computer quando il collegamento con il telefono la lascia passare.\n- **Scanner: pagine PDF.** Le pagine di un PDF che arrivano da uno scanner vengono lette una alla volta e con una dimensione limitata, e una sessione contiene solo tante pagine quante ne consente. Un PDF danneggiato dà un errore dello scanner invece di un arresto anomalo.\n- **Voce.** La libreria audio del motore è fissata alla versione che funziona con il modello vocale, così una versione più nuova non può più bloccare la voce.\n- **Cura quotidiana dei Suoi dati.** StarkLLM copia un database più vecchio prima che questa versione lo modifichi. Una prova del backup controlla esattamente i dati di ricerca salvati. Non c’è mai un secondo motore sugli stessi dati. L’icona nell’area di notifica dice che «Riservato» non invia documenti all’esterno.\n- **Codice sorgente delle parti GPL.** Le versioni esatte, l’offerta scritta e i file sorgente accompagnano ogni versione.\n- **Temi.** Il contrasto di ogni tema viene controllato così come viene disegnato, e corretto dove era basso.\n- Molte correzioni minori.\n\nI Suoi documenti e le Sue chat restano come sono.",
  "manual": {
    "nav": "Novità della 2.10",
    "h2": "Novità della 2.10",
    "intro": "Con StarkLLM 2.10 può parlare con StarkLLM e ascoltare la risposta, leggere una lettera accanto alla traduzione nella Sua lingua, farsi aiutare con un modulo PDF e scansionare una lettera direttamente nella posta in arrivo. Tutte le novità della 2.9 (qui sotto) ne fanno ancora parte.",
    "list": "- **Parla.** Tenga premuto un pulsante, parli e ascolti la risposta. La Sua voce viene trascritta sul Suo computer e non viene conservata. StarkLLM dice sempre che la sua voce è una voce di IA.\n- **Tradurre una lettera.** Nell’anteprima, **Traduci** mostra la lettera e una traduzione in parole semplici una accanto all’altra, paragrafo per paragrafo. Traduce solo un modello sul Suo computer. Fa fede l’originale.\n- **Moduli PDF.** StarkLLM elenca le caselle di un modulo e spiega ognuna con **Cosa scrivo qui?**. **Compila** propone solo ciò che sa dalla Sua memoria e dice da dove viene. Poi salvi o stampi il modulo.\n- **Scansionare una lettera.** In **Posta in arrivo**, uno scanner della Sua rete domestica scansiona direttamente in StarkLLM. Tutte le pagine diventano un solo PDF.\n- **Chat temporanea.** Una chat che non viene salvata né ricordata. Scompare quando la chiude.\n- **Tornare indietro in una chat.** **Tornare fino a qui** toglie i messaggi successivi, e **Nuova chat da qui** inizia una nuova chat da quel punto. I messaggi tolti vanno nel cestino.\n- **Blocca StarkLLM con Windows Hello.** Disattivato in modo predefinito. Mentre StarkLLM è bloccato, le Sue chat restano nascoste e il Suo telefono non può usarlo.\n- **Scadenze come calendario.** Le scadenze si possono vedere come elenco o come calendario, in persiano con il calendario persiano.\n- **Una domanda prima di inviare segreti.** Quando un messaggio sembra una password, un PIN, un codice, un numero di carta o un IBAN, StarkLLM chiede prima di inviarlo."
  },
  "help": "Novità della 2.10: Parla, la traduzione di una lettera, i moduli PDF, il pulsante di scansione nella posta in arrivo, la chat temporanea e il blocco con Windows Hello. Il centro assistenza nell’app (F1) spiega ognuna di queste funzioni. La sua pagina «Novità di StarkLLM 2.10» elenca le modifiche in parole semplici.",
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
        "v": "StarkLLM elenca le caselle di un modulo PDF e spiega ognuna in parole semplici con «Cosa scrivo qui?». «Compila» propone solo ciò che sa dalla Sua memoria e dice da dove viene. I numeri fiscali, d’identità e bancari li scrive Lei. Ciò che ha scritto resta quando torna alle caselle. Poi salvi o stampi il modulo."
      },
      {
        "k": "Tornare indietro in una chat",
        "v": "«Tornare fino a qui» toglie da una chat i messaggi successivi, e «Nuova chat da qui» inizia una nuova chat da quel punto. I messaggi tolti vanno nel cestino e si possono recuperare."
      },
      {
        "k": "Elimina per sempre",
        "v": "I dati che elimina per sempre vengono sovrascritti nel database, non solo segnati come spazio libero. Il primo avvio dopo l’aggiornamento riscrive il database una volta, dopo averne fatto una copia e solo se c’è abbastanza spazio libero sul disco. Possono volerci alcuni minuti."
      }
    ],
    "privacy-switch": [
      {
        "k": "Chat temporanea",
        "v": "Per una domanda di cui non deve restare nulla: una chat temporanea non viene salvata, non viene ricordata e non si trova nella ricerca. Scompare quando la chiude."
      },
      {
        "k": "Blocco con Windows Hello",
        "v": "Disattivato in modo predefinito. StarkLLM chiede Windows Hello all’avvio e dopo un’assenza. Fino ad allora le Sue chat restano nascoste e il Suo telefono non può usare StarkLLM. Il blocco nasconde StarkLLM; non cifra nulla. Se Windows Hello non si può usare affatto, StarkLLM si apre anche dopo che Lei ha bloccato il computer (tasto Windows + L) e ha effettuato di nuovo l’accesso a Windows."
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
      },
      {
        "k": "Parli come preferisce",
        "v": "Tenga premuto il pulsante o la barra spaziatrice, oppure tocchi una volta per iniziare e una per inviare. «Invia quando smetto di parlare» e «Conferma sempre prima di inviare» si trovano nelle impostazioni della conversazione vocale. Parla funziona con la tastiera e con un lettore di schermo."
      },
      {
        "k": "La risposta così come è scritta",
        "v": "Parla legge la stessa risposta della chat, con ogni importo, data e numero così come è scritto. Un IBAN viene letto a gruppi di quattro. Una risposta lunga si ferma in un buon punto, e «Leggi il resto» continua."
      },
      {
        "k": "Sempre una voce computerizzata",
        "v": "All’inizio Parla dice che è una voce di IA, e il pannello mostra «Voce computerizzata» mentre parla. Se il microfono non dà alcun suono, Parla chiude il turno con un messaggio. Questi avvisi non si possono disattivare."
      }
    ]
  },
  "phone": {
    "h2": "Novità sul telefono con la 2.10",
    "items": [
      {
        "icon": "key",
        "title": "Associazione solo con il Suo consenso",
        "text": "Il telefono e il computer mostrano le stesse sei cifre, e un telefono viene associato solo dopo che Lei ha premuto «Consenti» sul computer. Il codice sul computer è più grande e sta su un bordo bianco, e la fotocamera si apre solo quando Lei tocca. Se non legge il codice entro 10 secondi, l’app dice cosa provare."
      },
      {
        "icon": "calendar",
        "title": "Promemoria a computer spento",
        "text": "Il telefono conserva le scadenze e i suggerimenti dei prossimi 30 giorni, così i promemoria arrivano anche quando il computer è spento. Non si usa nessun account cloud."
      },
      {
        "icon": "doc",
        "title": "La lettera giusta",
        "text": "A una domanda dal telefono si risponde in base alla lettera che ha appena inviato o mostrato, anche quando fotografa una lettera dentro una chat."
      },
      {
        "icon": "home",
        "title": "Chiaro quando non riesce a collegarsi",
        "text": "Fuori casa, l’app mostra «Non raggiungibile» entro 15 secondi e dice perché, e si accorge altrettanto in fretta quando il computer è tornato. Se il computer ha rimosso il telefono, l’app lo dice. Il computer rinnova il suo certificato senza bisogno di associare di nuovo il telefono."
      },
      {
        "icon": "chat",
        "title": "Un documento in una chat",
        "text": "Un documento che allega in una chat va con la Sua prossima domanda, su Android e sull’iPhone. Una segnalazione su una risposta fatta sul telefono compare sul computer entro circa 20 secondi."
      },
      {
        "icon": "phone",
        "title": "iPhone: VoiceOver e testo grande",
        "text": "VoiceOver legge il mese di una data come una parola. Con il testo grande, Lucy e il puntino di una scadenza si ingrandiscono, e i titoli delle chat non vengono tagliati."
      },
      {
        "icon": "globe",
        "title": "Più lingue",
        "text": "L’app Android ora parla anche russo, hindi, indonesiano e il portoghese del Portogallo."
      }
    ],
    "pairNote": "Dalla 2.10, il telefono e il computer mostrano poi le stesse sei cifre. Se corrispondono, prema «Consenti» sul computer."
  }
};
