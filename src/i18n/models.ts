// /models "Which AI model is right for me?": the models of the app's Model Hub by what a visitor wants to do.
// Facts from the app repo (main): backend/app/services/llm_service.py RECOMMENDED_MODELS (download size, memory) and
// backend/app/core/model_tiers.json (which model StarkLLM chooses at the first start, src/i18n/manualModels.ts TIERS).
// Change ROWS when those change. Models whose safety training was removed are not offered, listed or recommended by the
// app (docs/model-manager-plan.md, "Models outside the list"): the page only explains them, in a closed section, with no names.
import type { Lang } from './ui';

/** One row per use: the model names (from the app's list), the download size and what the computer needs. */
export const ROWS = [
  { id: 'letters', models: ['qwen3:4b-instruct', 'gemma3:4b'], size: '2.5 / 3.3 GB' },   // gemma3:4b for fa, tr, ar, pt, ja (text_by_language)
  { id: 'long', models: ['qwen3:8b'], size: '5.2 GB' },
  { id: 'best', models: ['qwen3:14b'], size: '9.3 GB' },
  { id: 'photos', models: ['gemma3:4b', 'qwen2.5vl:7b', 'gemma3:12b'], size: '3.3 / 6.0 / 8.1 GB' },
  { id: 'small', models: ['llama3.2:3b'], size: '2.0 GB' },
] as const;
export type RowId = (typeof ROWS)[number]['id'];

export type ModelsText = {
  nav: string;                 // header link
  title: string;               // <title>, ends in " | StarkLLM"
  description: string;         // meta description
  eyebrow: string;
  h1: string;
  lede: string;
  tableH: string;              // heading above the table
  cols: [string, string, string, string];   // If you want … | Model | Download | Your computer needs
  rows: Record<RowId, { want: string; needs: string; note: string }>;
  changeH: string;
  change: string;              // where to change the model in the app
  knowH: string;
  know: string[];              // short points
  modH: string;                // closed section: models with the safety training removed
  mod: string[];               // its paragraphs
  source: string;              // where the facts come from
};

const en: ModelsText = {
  nav: 'Which model?',
  title: 'Which AI model is right for me? | StarkLLM',
  description: 'Which AI model fits your letters, long documents, photos of letters or a small PC: the models of StarkLLM compared, with download size and what your computer needs.',
  eyebrow: 'Models',
  h1: 'Which AI model is right for me?',
  lede: 'At the first start StarkLLM looks at your computer and chooses a model that fits it. You can change it at any time. This page shows which model suits which use. Every model runs on your own computer.',
  tableH: 'By what you want to do',
  cols: ['If you want …', 'Model', 'Download', 'Your computer needs'],
  rows: {
    letters: { want: 'Letters, bills and deadlines on an ordinary laptop', needs: '8 GB of memory. No graphics card needed.', note: 'StarkLLM chooses it on most laptops. Good for amounts, dates and short answers.' },
    long: { want: 'Long documents and contracts, more careful answers', needs: 'A graphics card with 11 GB of video memory, or a Mac with 24 GB of memory.', note: 'StarkLLM chooses it on computers like these. Its answers are more careful than those of the small model.' },
    best: { want: 'The most careful answers, web tasks and the terminal', needs: 'A graphics card with 20 GB of video memory, or a Mac with 32 GB of memory.', note: 'StarkLLM chooses it on computers like these. Web tasks and the terminal work best with a model of this size or larger.' },
    photos: { want: 'Photos and scans of letters', needs: 'Small: 8 GB of memory. Medium: 11 GB of video memory. Large: 20 GB of video memory.', note: 'An image model reads the photo; the chat model then answers. StarkLLM downloads it the first time you add a photo or scan.' },
    small: { want: 'An old or small computer', needs: '4 GB of memory at least, 8 GB is better.', note: 'The smallest and fastest model. It makes more mistakes with documents: check its answers.' },
  },
  changeH: 'How to change the model',
  change: 'Choose the model in the model selector (AI Model, at the bottom left of the sidebar). The Model Hub lists the models and shows whether they fit your computer. A new model answers from your next question on; your chats stay.',
  knowH: 'Good to know',
  know: [
    'A larger model answers more carefully, but it is slower and needs more memory.',
    'The first answer after a start takes longer: the model is loaded first.',
    'Every model here can be wrong. Check an important date or amount against the letter.',
    'The models run on your computer with Ollama. After the download they work without internet.',
  ],
  modH: 'Models with their safety training removed ("uncensored")',
  mod: [
    'Some people share copies of open models whose safety training was removed or weakened. They are often called "uncensored" or "abliterated".',
    'StarkLLM does not offer, list or recommend such models, and it never chooses one by itself. If you install one by its name, it works like any other model outside our list.',
    'Keep in mind: such a model refuses less, so it can more easily give harmful or wrong answers. We have not checked it, and it comes from people we do not know. Install models only from sources you trust.',
  ],
  source: 'Sizes and needs as in the Model Hub of StarkLLM 2.9.',
};

const de: ModelsText = {
  nav: 'Welches Modell?',
  title: 'Welches KI-Modell passt zu mir? | StarkLLM',
  description: 'Welches KI-Modell zu Ihren Briefen, langen Dokumenten, Fotos von Briefen oder einem kleinen PC passt: die Modelle von StarkLLM im Vergleich, mit Downloadgröße und dem, was Ihr Computer braucht.',
  eyebrow: 'Modelle',
  h1: 'Welches KI-Modell passt zu mir?',
  lede: 'Beim ersten Start prüft StarkLLM Ihren Computer und wählt ein passendes Modell. Sie können es jederzeit wechseln. Diese Seite zeigt, welches Modell zu welchem Zweck passt. Jedes Modell läuft auf Ihrem eigenen Computer.',
  tableH: 'Nach dem, was Sie tun möchten',
  cols: ['Wenn Sie …', 'Modell', 'Download', 'Ihr Computer braucht'],
  rows: {
    letters: { want: 'Briefe, Rechnungen und Fristen auf einem normalen Laptop', needs: '8 GB Arbeitsspeicher. Keine Grafikkarte nötig.', note: 'StarkLLM wählt es auf den meisten Laptops. Gut für Beträge, Daten und kurze Antworten.' },
    long: { want: 'Lange Dokumente und Verträge, sorgfältigere Antworten', needs: 'Eine Grafikkarte mit 11 GB Grafikspeicher oder ein Mac mit 24 GB Arbeitsspeicher.', note: 'StarkLLM wählt es auf solchen Computern. Seine Antworten sind sorgfältiger als die des kleinen Modells.' },
    best: { want: 'Die sorgfältigsten Antworten, Web-Aufgaben und das Terminal', needs: 'Eine Grafikkarte mit 20 GB Grafikspeicher oder ein Mac mit 32 GB Arbeitsspeicher.', note: 'StarkLLM wählt es auf solchen Computern. Web-Aufgaben und das Terminal funktionieren am besten mit einem Modell dieser Größe oder größer.' },
    photos: { want: 'Fotos und Scans von Briefen', needs: 'Klein: 8 GB Arbeitsspeicher. Mittel: 11 GB Grafikspeicher. Groß: 20 GB Grafikspeicher.', note: 'Ein Bildmodell liest das Foto, dann antwortet das Chatmodell. StarkLLM lädt es, wenn Sie zum ersten Mal ein Foto oder einen Scan hinzufügen.' },
    small: { want: 'Ein älterer oder kleiner Computer', needs: 'Mindestens 4 GB Arbeitsspeicher, besser 8 GB.', note: 'Das kleinste und schnellste Modell. Bei Dokumenten macht es mehr Fehler: Prüfen Sie seine Antworten.' },
  },
  changeH: 'So wechseln Sie das Modell',
  change: 'Wählen Sie das Modell in der Modellauswahl (KI-Modell, unten links in der Seitenleiste). Der Model Hub listet die Modelle und zeigt, ob sie zu Ihrem Computer passen. Ein neues Modell antwortet ab Ihrer nächsten Frage; Ihre Chats bleiben erhalten.',
  knowH: 'Gut zu wissen',
  know: [
    'Ein größeres Modell antwortet sorgfältiger, ist aber langsamer und braucht mehr Speicher.',
    'Die erste Antwort nach einem Start dauert länger: Das Modell wird zuerst geladen.',
    'Jedes Modell hier kann sich irren. Prüfen Sie ein wichtiges Datum oder einen Betrag am Brief.',
    'Die Modelle laufen mit Ollama auf Ihrem Computer. Nach dem Download funktionieren sie ohne Internet.',
  ],
  modH: 'Modelle ohne Sicherheitstraining („uncensored“)',
  mod: [
    'Manche Leute teilen Kopien offener Modelle, deren Sicherheitstraining entfernt oder abgeschwächt wurde. Sie heißen oft „uncensored“ oder „abliterated“.',
    'StarkLLM bietet solche Modelle nicht an, listet sie nicht und empfiehlt sie nicht, und es wählt nie selbst eines. Wenn Sie eines über seinen Namen installieren, funktioniert es wie jedes andere Modell außerhalb unserer Liste.',
    'Bedenken Sie: Ein solches Modell lehnt weniger ab und kann deshalb leichter schädliche oder falsche Antworten geben. Wir haben es nicht geprüft, und es stammt von Leuten, die wir nicht kennen. Installieren Sie Modelle nur aus Quellen, denen Sie vertrauen.',
  ],
  source: 'Größen und Anforderungen wie im Model Hub von StarkLLM 2.9.',
};

// Other languages: src/i18n/langs/<lang>/models.ts (default export, same shape as `en`).
const more = Object.fromEntries(Object.entries(import.meta.glob('./langs/*/models.ts', { eager: true, import: 'default' }))
  .map(([p, v]) => [p.split('/').slice(-2)[0], v as ModelsText]));
export const modelsText = { en, de, ...more } as Record<Lang, ModelsText>;
