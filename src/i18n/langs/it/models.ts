// /models "Which AI model is right for me?" (it). English source and the type: src/i18n/models.ts.
import type { ModelsText } from '../../models';

const t: ModelsText = {
  nav: 'Quale modello?',
  title: 'Quale modello di IA fa per me? | StarkLLM',
  description: 'Quale modello di IA è adatto alle Sue lettere, ai documenti lunghi, alle foto di lettere o a un piccolo PC: i modelli di StarkLLM a confronto, con la dimensione del download e ciò che serve al Suo PC.',
  eyebrow: 'Modelli',
  h1: 'Quale modello di IA fa per me?',
  lede: 'Al primo avvio StarkLLM esamina il Suo PC e sceglie un modello adatto. Può cambiarlo in qualsiasi momento. Questa pagina mostra quale modello è adatto a quale uso. Ogni modello funziona sul Suo PC.',
  tableH: 'In base a ciò che vuole fare',
  cols: ['Se vuole …', 'Modello', 'Download', 'Al Suo PC serve'],
  rows: {
    letters: { want: 'Lettere, bollette e scadenze su un normale portatile', needs: '8 GB di memoria. Non serve una scheda grafica.', note: 'StarkLLM lo sceglie sulla maggior parte dei portatili. Va bene per importi, date e risposte brevi.' },
    long: { want: 'Documenti lunghi e contratti, risposte più accurate', needs: 'Una scheda grafica con 11 GB di memoria video, oppure un Mac con 24 GB di memoria.', note: 'StarkLLM lo sceglie su PC come questi. Le sue risposte sono più accurate di quelle del modello piccolo.' },
    best: { want: 'Le risposte più accurate, le attività web e il terminale', needs: 'Una scheda grafica con 20 GB di memoria video, oppure un Mac con 32 GB di memoria.', note: 'StarkLLM lo sceglie su PC come questi. Le attività web e il terminale funzionano meglio con un modello di questa dimensione o più grande.' },
    photos: { want: 'Foto e scansioni di lettere', needs: 'Piccolo: 8 GB di memoria. Medio: 11 GB di memoria video. Grande: 20 GB di memoria video.', note: 'Un modello per le immagini legge la foto, poi risponde il modello di chat. StarkLLM lo scarica la prima volta che aggiunge una foto o una scansione.' },
    small: { want: 'Un PC vecchio o piccolo', needs: 'Almeno 4 GB di memoria, meglio 8 GB.', note: 'Il modello più piccolo e veloce. Sbaglia di più con i documenti: controlli le sue risposte.' },
  },
  changeH: 'Come cambiare modello',
  change: 'Scelga il modello nel selettore dei modelli (Modello IA, in basso a sinistra nella barra laterale). L’hub dei modelli elenca i modelli e mostra se sono adatti al Suo PC. Un nuovo modello risponde dalla Sua domanda successiva; le Sue chat restano.',
  knowH: 'Da sapere',
  know: [
    'Un modello più grande risponde con più cura, ma è più lento e richiede più memoria.',
    'La prima risposta dopo l’avvio richiede più tempo: prima viene caricato il modello.',
    'Ogni modello qui può sbagliare. Controlli sulla lettera una data o un importo importante.',
    'I modelli funzionano sul Suo PC con Ollama. Dopo il download funzionano senza internet.',
  ],
  modH: 'Modelli senza addestramento alla sicurezza («uncensored»)',
  mod: [
    'Alcune persone condividono copie di modelli aperti il cui addestramento alla sicurezza è stato rimosso o indebolito. Spesso si chiamano «uncensored» o «abliterated».',
    'StarkLLM non offre, non elenca e non consiglia questi modelli, e non ne sceglie mai uno da solo. Se ne installa uno dal suo nome, funziona come ogni altro modello fuori dal nostro elenco.',
    'Tenga presente: un modello così rifiuta meno, quindi può dare più facilmente risposte dannose o sbagliate. Non lo abbiamo controllato e viene da persone che non conosciamo. Installi modelli solo da fonti di cui si fida.',
  ],
  source: 'Dimensioni e requisiti come nel hub dei modelli di StarkLLM 2.9.',
};
export default t;
