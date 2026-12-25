// Pagina Telefono (2026, nuova). Fonti: docs/android-companion.md, docs/phone-away.md, RELEASE_NOTES.md 2.4.0–2.6.0 (repository dell'app v2.6.0).
// Le sezioni "Come si collega" e i livelli provengono da src/i18n/release250.ts (product.phone), che ogni lingua ha.
export default {
  meta: {
    title: 'Telefono: StarkLLM per Android | StarkLLM',
    description: 'L’app StarkLLM per Android interroga il Suo computer sui Suoi documenti, invia foto di lettere e mostra le Sue scadenze. A casa direttamente, fuori casa solo se Lei lo consente, cifrato dal telefono al Suo computer.',
  },
  hero: {
    eyebrow: 'Android · anteprima',
    h1: 'Il telefono chiede. Il computer risponde.',
    lede: 'L’app StarkLLM per Android lavora insieme al Suo computer. I documenti, l’indice e il modello di IA restano sul computer; il telefono fa domande, invia foto di lettere e mostra le Sue scadenze.',
  },
  does: {
    h2: 'Che cosa fa il telefono',
    items: [
      { icon: 'chat', title: 'Domande sui Suoi documenti', text: 'Le aree di lavoro e le chat del Suo computer, risposte che compaiono man mano che vengono scritte, con i documenti usati mostrati sotto, e l’avviso per le citazioni che non si trovano nei Suoi documenti.' },
      { icon: 'camera', title: 'Inviare lettere', text: 'Fotografi una lettera o condivida un PDF da un’altra app. Il Suo computer la legge, compreso il testo nelle foto. Dopo l’invio le foto vengono eliminate dal telefono.' },
      { icon: 'calendar', title: 'Scadenze', text: 'Scadute, oggi, questa settimana, più avanti. «Fatto» segna una scadenza sul computer; un widget nella schermata iniziale mostra le prossime tre.' },
      { icon: 'mic', title: 'Dettatura', text: 'Tenga premuto il pulsante del microfono e parli. A trascrivere è il modello vocale sul Suo computer, non un servizio online.' },
      { icon: 'pc', title: 'Questo PC', text: 'Connessione, versione, modello di IA, backup e protezione a colpo d’occhio. Con l’autorizzazione più alta (3/3): avviare un backup o portare StarkLLM al livello «Offline», confermando con l’impronta digitale.' },
      { icon: 'lock', title: 'Blocco dell’app', text: 'Impronta digitale all’apertura dell’app. Finché è attivo, niente screenshot e nessuna anteprima tra le app recenti.' },
    ],
  },
  pair: {
    h2: 'Abbinato in tre passaggi, a casa',
    steps: [
      { t: 'Lo attivi', v: 'Sul computer apra Impostazioni › Telefono e attivi il collegamento con il telefono. Per impostazione predefinita è spento.' },
      { t: 'Mostri il codice QR', v: 'Il codice vale 5 minuti e funziona una sola volta.' },
      { t: 'Lo scansioni con l’app', v: 'Il telefono memorizza il certificato del computer e da quel momento parla solo con quel computer.' },
    ],
    note: 'Uno stesso telefono può essere abbinato a più computer, e Impostazioni › Telefono sul computer elenca ogni telefono con «Rimuovi».',
  },
  connects: { h2: 'Come si collega', levelsH: 'Per ogni telefono, Lei sceglie che cosa può fare' },
  relay: {
    h2: 'Che cosa vede il relay, e che cosa no',
    lede: 'Fuori casa, il telefono e il Suo computer si incontrano presso il relay di StarkLLM. Viene provata prima una connessione diretta, e il relay è la riserva. In entrambi i casi la cifratura va dal telefono al Suo computer, quindi il relay si limita a inoltrare byte.',
    cols: ['Il relay vede', 'Il relay non vede mai', 'Il relay conserva'],
    sees: ['Per quale computer è una connessione (un ID casuale)', 'Quando avviene una connessione', 'Quanti dati passano', 'Gli indirizzi IP del telefono e del computer (usati solo contro gli abusi, non memorizzati)'],
    never: ['Le Sue domande e risposte', 'I Suoi documenti e le Sue foto', 'Il token del dispositivo o il Suo account'],
    keeps: ['Un ID casuale per ogni computer', 'Un hash del segreto del computer', 'Nessun contenuto e nessun registro dei contenuti'],
  },
  limits: {
    h2: 'Buono a sapersi',
    items: [
      'L’app è un’anteprima. L’app per iPhone arriverà presto.',
      'Fuori casa funziona solo mentre il computer è acceso, StarkLLM è in esecuzione e l’interruttore della privacy è su «Connesso».',
      'Fuori casa viene provata prima una connessione diretta e cifrata, e il relay è la riserva. Una connessione diretta dipende dalle reti e non è sempre possibile.',
      'Una domanda dal telefono riceve risposta sul Suo computer senza ricerca web e senza modelli cloud, anche fuori casa.',
      'Android 10 o successivo. L’app non ha strumenti di analisi, né un servizio di segnalazione degli arresti anomali, e non usa i servizi in background di Google (Google Play Services).',
    ],
  },
  play: { h2: 'Come ottenere l’app Android', text: 'L’app Android è su Google Play in fase di test. Invii il Suo indirizzo e-mail a info@starkllm.com per ricevere il link.' },
  shots: { pc: '12-settings-phone', phone: 'phone-01-chat' },
};
