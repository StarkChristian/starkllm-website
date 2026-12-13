// StarkLLM 2.8.1 (it): news pill, changelog entry, manual section, help note and feature points, translated from the
// release notes of the app (PR 505, RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.1 or newer
// (src/i18n/release281.ts), so an early merge is harmless.
export default {
  "tag": "Novità della 2.8.1",
  "pill": "Aiuto integrato e chat lunghe che ricordano",
  "title": "Aiuto integrato, chat lunghe con più memoria, risposte più chiare dai Suoi documenti",
  "notes": "- **Aiuto integrato.** Una breve visita guidata al primo avvio e un centro assistenza nell’app. Lucy risponde alle domande su StarkLLM partendo dalla guida presente su questo PC. In più, un modulo per richieste di assistenza e suggerimenti; i Suoi messaggi vengono conservati per 90 giorni.\n- **Le chat lunghe ricordano di più.** Un riepilogo aggiornato man mano conserva i fatti iniziali. Un indicatore mostra quanto è piena la conversazione, e in Impostazioni › Chat ne sceglie la dimensione. Un messaggio fissato resta parola per parola, e un documento fissato viene nominato in ogni risposta.\n- **Risposte migliori dai Suoi documenti.** Un’area di lavoro piccola viene letta per intero. In quelle più grandi si usano i passaggi migliori di ogni documento, il triplo di prima sui PC con memoria sufficiente. La ricerca trova ora con più affidabilità lettere e buste paga scansionate.\n- **Date e giorni della settimana corretti.** StarkLLM calcola da sé il giorno della settimana di una data, invece di far contare il modello di IA. Se una risposta indica una scadenza o un giorno della settimana sbagliati, StarkLLM aggiunge una riga con il dato corretto.\n- **Risposte pulite.** Il ragionamento interno del modello non compare più a metà di una risposta.\n- **Niente attese in silenzio.** Mentre un modello si carica, l’app lo dice. Se non risponde entro tre minuti, ci riprova una volta e poi mostra un messaggio chiaro.\n- **Più segnali di truffa.** Gli schemi di truffa comuni in e-mail e SMS, come una «carta bloccata» per cui tenere pronti il PIN o un codice di conferma, ricevono ora un avviso chiaro. Lo stesso vale per gli SMS incollati con un link scritto senza «http». Se davanti a una lettera o a un SMS sospetti chiede «Devo pagare questo?», l’avviso viene prima della risposta, e il numero di conto e il nome del beneficiario del truffatore non vengono ripetuti. Questi avvisi aiutano, ma non possono riconoscere ogni truffa.\n- **n8n dalla chat.** StarkLLM può elencare, spiegare, creare, modificare e provare i Suoi workflow di n8n tramite l’accesso MCP di n8n stesso. Le chiede prima di attivare o eliminare un workflow e conserva un backup prima di ogni modifica. Gli errori vengono mostrati nella lingua dell’app. n8n è un programma a sé; StarkLLM non lo include.\n- **Attività web verificabili.** Un’attività web prende nota di ciò che ha trovato e dice «fatto» solo con una prova.\n- **Scarabocchi notturni** è il nuovo aspetto predefinito per chi non ha mai scelto un tema.\n- **Collegare il telefono senza scansione.** In Impostazioni › Telefono, accanto al codice QR di abbinamento, c’è ora il pulsante «Copia link».\n- **Aggiornamenti più sicuri.** Ogni errore di aggiornamento viene mostrato, e il motore parte solo quando tutti i suoi file sono completi. Prima di ogni aggiornamento viene fatta una copia dei Suoi dati.\n- Molte piccole correzioni.\n\nI Suoi documenti, le chat e l’indice di ricerca restano come sono.\n\n**Dalla 2.0.7 in poi:** Impostazioni › Informazioni su StarkLLM › «Verifica aggiornamenti» › «Scarica e installa».",
  "manual": {
    "nav": "Novità della 2.8.1",
    "h2": "Novità della 2.8.1",
    "intro": "StarkLLM 2.8.1 porta l’aiuto nell’app, chat lunghe che ricordano di più, risposte più chiare dai Suoi documenti e un controllo migliore dei messaggi di truffa. Tutte le novità della 2.8.0 e delle versioni precedenti (più sotto) fanno ancora parte dell’app."
  },
  "help": "Dalla 2.8.1 l’app ha un proprio aiuto: una breve visita guidata al primo avvio, un centro assistenza (F1), Lucy, che risponde alle domande su StarkLLM partendo dalla guida presente sul Suo PC, e un modulo per richieste di assistenza e suggerimenti.",
  "features": {
    "documents": [
      {
        "k": "Chat lunghe",
        "v": "Un riepilogo aggiornato man mano conserva i fatti iniziali, e un indicatore mostra quanto è piena la conversazione. La dimensione si sceglie in Impostazioni › Chat. Un messaggio fissato resta parola per parola."
      },
      {
        "k": "Risposte migliori dai documenti",
        "v": "Un’area di lavoro piccola viene letta per intero. In quelle più grandi si usano i passaggi migliori di ogni documento."
      },
      {
        "k": "Date corrette",
        "v": "Se una risposta indica una scadenza o un giorno della settimana sbagliati, StarkLLM aggiunge una riga con il dato corretto."
      }
    ],
    "scans": [
      {
        "k": "Lettere scansionate",
        "v": "La ricerca trova ora con più affidabilità lettere e buste paga scansionate."
      }
    ],
    "safety": [
      {
        "k": "Lettere e SMS sospetti",
        "v": "Se chiede «Devo pagare questo?», l’avviso di truffa viene prima della risposta, senza ripetere il numero di conto né il nome del beneficiario. Gli avvisi aiutano, ma non possono riconoscere ogni truffa."
      }
    ],
    "tools": [
      {
        "k": "n8n dalla chat",
        "v": "Con il Suo n8n, StarkLLM può elencare, spiegare, creare, modificare e provare i Suoi workflow tramite l’accesso MCP di n8n. Chiede prima di attivare o eliminare un workflow e conserva un backup prima di ogni modifica. n8n è un programma a sé; StarkLLM non lo include."
      }
    ],
    "themes": [
      {
        "k": "Scarabocchi notturni come predefinito",
        "v": "Chi non ha mai scelto un tema vede StarkLLM in Scarabocchi notturni."
      }
    ]
  }
};
