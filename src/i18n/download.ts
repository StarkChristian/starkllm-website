import { byLang, type Lang } from './ui';
// Copy for the download page, EN and DE. German is a first draft and needs a native review before launch.
import { V, SIZE_MB, RELEASE } from '../data/release';
import { macNow } from './release290';

// Sizes come from the release itself, so they cannot go stale (2.0.11 showed the 2.0.5 sizes).
const mb = (b: number, locale: string) => (b / 1_000_000).toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const bytes = (b: number, locale: string) => b.toLocaleString(locale);
const SETUP = RELEASE.setup.size, PORTABLE = RELEASE.portable?.size ?? 0;
export const GITHUB_URL = 'https://github.com/StarkChristian/StarkLLM';

export const toolStep = `tool_call: search_local_kb
// Human approval gate
{
  "query": "security policy",
  "top_k": 3
}
Approved`;

const downloadBase = {
  en: {
    meta: { title: 'Download | StarkLLM', description: `Download StarkLLM ${V} for Windows 10 and 11: a free, open-source AI assistant that answers from your documents on your own computer. Installer, SHA-256, setup and requirements.` },
    hero: { eyebrow: 'Download', h1: 'Download StarkLLM', lede: 'Free for Windows 10 and 11. Your documents stay on your computer.' },
    helpCallout: { h: 'Installation not working?', text: 'StarkLLM brings its own engine; the only other program it needs is Ollama for the AI models, and it can install Ollama for you. The Help page has a checklist with a test for every step and fixes for the most common problems.', link: 'Open Help & Troubleshooting' },
    release: {
      h2: 'Release package',
      facts: [
        ['Version', `v${V} for Windows (everything included; only Ollama is added, and StarkLLM can install it)`],
        ['License', 'Apache 2.0 (open source)'],
        ['Installer size', `${mb(SETUP, 'en-US')} MB (${bytes(SETUP, 'en-US')} bytes)`],
        ...(PORTABLE ? [['Portable app size', `${mb(PORTABLE, 'en-US')} MB (${bytes(PORTABLE, 'en-US')} bytes)`]] : []),
      ],
      installer: `Download v${V} installer (.exe)`,
      portable: 'Portable (.exe)',
      github: 'GitHub',
      shaH: 'SHA-256 checksums',
      shaLede: 'To make sure the file is complete and unchanged before you run it, compare the SHA-256 checksum of your download:',
      setupLabel: `StarkLLM-v${V}-Setup.exe (Windows installer)`,
      portableLabel: `StarkLLM-v${V}-Portable.exe (portable executable)`,
      verify: 'Verify in PowerShell:',
    },
    setup: {
      h2: 'Setup steps',
      intro: 'StarkLLM brings its own engine; Docker Desktop and WSL2 are not needed. The first start downloads the AI models you do not have yet (about 3 to 10 GB) and, if you let it, Ollama; later starts take seconds. Already installed (2.0.7 or later)? Settings › About StarkLLM › Check for updates › Download and install.',
      steps: [
        { t: 'Run the StarkLLM installer', v: `Download and run StarkLLM-v${V}-Setup.exe. The installer contains the engine and creates desktop shortcuts.` },
        { t: 'Start StarkLLM', v: 'Click the StarkLLM shortcut. The app starts its engine and checks Ollama.' },
        { t: 'Install Ollama if it is missing', v: 'If Ollama is not installed, the window offers "Install Ollama for me": StarkLLM downloads the official installer from ollama.com (about 2 GB), checks its signature and installs it; no administrator rights are needed. You can also install Ollama yourself from ollama.com.' },
        { t: 'Wait for the first start', v: 'StarkLLM downloads the AI models (a chat model of the qwen3 family that StarkLLM picks to match the hardware of this computer, and nomic-embed-text; suitable models you already have in Ollama are used), shows the progress and then opens in its own window. If something is missing, the window says what and how to fix it (logs: %APPDATA%\\StarkLLM\\engine.log and engine-native.log).' },
        { t: 'Create a workspace and add a document', v: 'StarkLLM signs you in as the user of this computer; you do not need to create an online account. Create a workspace, add a document and ask a question about it.' },
      ],
    },
    prereq: {
      h2: 'Prerequisites checklist',
      lede: 'Before you start StarkLLM, confirm that all of the following are in place:',
      items: [
        ['OS', 'Windows 10 or 11 (64-bit). Mac: coming soon. The Mac version is in its final tests and will be released soon, signed with our Apple developer certificate.'],
        ['Software', 'Only Ollama, for the AI models. StarkLLM can install the official version for you ("Install Ollama for me"), or you get it from ollama.com. Docker Desktop and WSL2 are not needed since v2.2.'],
        ['Models and disk', 'Downloaded automatically on the first start (about 3 to 10 GB). Keep at least 15 GB of free disk space.'],
        ['Hardware', 'At least 8 GB of RAM, 16 GB recommended. A graphics card is optional, but strongly recommended: one with at least 6 GB of its own memory makes answers much faster. Since v2.3 StarkLLM also lets Ollama use integrated AMD Radeon and Intel Arc/Iris graphics. StarkLLM picks the AI model to match the computer; the manual lists which one.'],
        ['Supported formats', 'Documents: PDF, Word (DOCX, with tables), Excel (XLSX), PowerPoint (PPTX), EPUB, TXT, Markdown, CSV, JSON, XML, HTML, logs and images (PNG, JPG, WEBP, TIFF, with OCR), up to 100 MB. Recordings: MP3, M4A, WAV, OGG, FLAC, the audio track of MP4, MOV and MKV videos and more, up to 500 MB.'],
      ],
    },
    smart: {
      h2: 'Code signing: how to check the installer',
      text: 'Since v2.1.2 the installer, StarkLLM.exe and the uninstaller are signed with a Certum code signing certificate issued to "Open Source Developer Christian Stark", with a timestamp. The signature lets Windows verify the publisher and shows that the files were not changed after signing. The built-in updater only installs updates signed with this name.',
      checkH: 'Check the signature yourself',
      check: [
        `Right-click the downloaded installer (StarkLLM-v${V}-Setup.exe) and choose Properties.`,
        'Open the Digital Signatures tab. The signer must be "Open Source Developer Christian Stark".',
        'Select the signature and click Details. Windows must say "This digital signature is OK".',
      ],
      dlls: 'Some parts made by other projects (DLL files) are not signed by us. That is intended: the installer, StarkLLM.exe, the uninstaller and the program files of the engine are signed.',
      warnH: 'Windows still shows a warning (SmartScreen or Smart App Control)?',
      warn: 'The signature lets Windows verify the publisher, but Windows can still warn about a file it has not seen often. Check the publisher name as described above and compare the SHA-256 checksum. If both match, you can continue (in SmartScreen: More info, then Run anyway). If the name is different, the Digital Signatures tab is missing or the checksum does not match, do not run the file: download it again from this page and tell us at info@starkllm.com. Do not turn off Smart App Control, SmartScreen or any other security setting to install StarkLLM.',
    },
    notes: { h: 'Important notes', items: ['StarkLLM is free and open source (Apache 2.0), for personal, research and commercial use.', 'Provided "as is" without warranty or liability of any kind.'] },
    walk: {
      h2: 'Application walkthrough',
      lede: 'A step-by-step look at what to expect when you run StarkLLM on your machine.',
      steps: [
        { t: 'Step 1: Knowledge Base and workspaces', v: 'Map local folders to index documents into a persistent Knowledge Base layer.', kind: 'kb', alt: 'StarkLLM Knowledge Base configuration' },
        { t: 'Step 2: Chat with your documents', v: 'Ask a question and see which file each answer comes from.', kind: 'chat', alt: 'StarkLLM chat with documents' },
        { t: 'Step 3: Sources you can check', v: 'Click a source under an answer to read the passages it was based on, word for word, and open the document at that page.', kind: 'sources', alt: 'The passages an answer was based on, shown word for word with a link to the page' },
        { t: 'Step 4: Safe local tools', v: 'Review, edit and approve in-process model tool calls directly in the chat.', kind: 'tool' },
        { t: 'Step 5: 23 themes', v: 'Switch at once between Doodle Night, Paper, High Contrast Dark and more.', kind: 'appearance', alt: 'StarkLLM settings and theme gallery' },
      ],
    },
    faq: {
      h2: 'Frequently asked questions',
      items: [
        ['Does my data leave my computer?', 'StarkLLM is designed to keep your data on your machine. Your documents are stored on your computer, and the AI runs on your computer through Ollama. Nothing leaves your computer unless you turn on an optional online feature, for example: web search, a web task, a cloud model provider, an import from the web, market prices, the phone away from home (directly or through the StarkLLM relay) or the update check; the Privacy page lists them all. Settings › Privacy & network lists every connection StarkLLM makes, and the Offline level of the privacy switch refuses all of them. Commands you allow in Terminal and tool servers you add run as your own programs and are not listed.'],
        ['Is there an app for my phone?', 'Yes, for Android, as a preview. It works together with StarkLLM on your computer. The Android app is on Google Play in a test phase. Send your e-mail address to info@starkllm.com to get the link.'],
        ['Is StarkLLM free?', 'Yes. It is free and open source under Apache 2.0 for personal, research and commercial use. No subscriptions, telemetry or hidden tiers. Provided "as is" with no warranty.'],
        ['Why can answers be slow?', 'Speed depends on your hardware. Without its own graphics card, the AI runs on the main processor, which is much slower. A graphics card with at least 6 GB of its own memory makes answers much faster.'],
        ['Is the installer signed? What if SmartScreen or Smart App Control warns me?', 'Yes. Since v2.1.2 the installer, StarkLLM.exe and the uninstaller are signed by "Open Source Developer Christian Stark", so Windows can verify the publisher. If Windows still warns, check the publisher name (right-click the installer, Properties, Digital Signatures) and compare the SHA-256 checksum on this page. Run the file only if both match. Do not turn off Smart App Control or any other security setting.'],
        ['What hardware do I need?', 'At least 8 GB of RAM (16 GB recommended) and 15 GB of free disk space. StarkLLM picks the AI model to match your computer: qwen3:4b on the processor or with a graphics card of up to 10 GB of its own memory, qwen3:8b from 11 GB, qwen3:14b from 20 GB.'],
        ['What is the difference between normal chat and document chat?', 'Normal chat uses only what the model learned in training. Document chat first searches your documents, gives the matching passages to the model and shows where the answer comes from.'],
        ['What is the difference between workspace documents and the Knowledge Base?', 'Workspace documents are isolated to one project. The Knowledge Base is a persistent, global folder on your machine that any chat can reference.'],
        ['The window says "StarkLLM could not start". What now?', 'StarkLLM starts its own engine and Ollama. When a step fails, the window lists what is missing (for example Ollama not installed, a busy port (another program is using the same connection), a program file Windows blocked, or an engine error with its last log lines) and has a Retry button. The logs are in %APPDATA%\\StarkLLM (engine.log, and engine-native.log for the engine). The Help page lists the fixes.'],
        ['What if the app opens but chat does not connect?', 'The chat needs Ollama. If the window said "StarkLLM is running without its AI runtime", install or start Ollama and press Retry; StarkLLM then downloads the models (a qwen3 chat model that matches the hardware of the computer, and nomic-embed-text). The engine talks to Ollama on your computer at 127.0.0.1:11434.'],
        ['Can I inspect the source code?', 'Yes. StarkLLM is fully open source on GitHub at StarkChristian/StarkLLM under the Apache 2.0 license.'],
        ['Where can I send feedback or contribute?', 'We welcome feedback. Email info@starkllm.com or open an issue on the GitHub repository.'],
      ],
    },
    terminal: {
      h2: 'Install from the terminal',
      lede: 'One line in PowerShell downloads the latest release from GitHub, checks its SHA-256 checksum and its signature (Christian Stark, Certum) and only then installs StarkLLM for your user. No administrator rights needed.',
      winH: 'Windows (PowerShell)',
      safeH: 'Safer: download, read, then run',
      safeText: `Download the script, read it, then run it. Options are described in the script itself and on its GitHub page.`,
      macH: 'macOS',
      soon: 'Coming soon',
      macText: 'The Mac version is in its final tests and will be released soon, signed with our Apple developer certificate.',
      copy: 'Copy',
      copied: 'Copied',
      docs: 'What the script checks, step by step (GitHub)',
    },
    contribute: { h2: 'Contribute and suggest improvements', text: 'StarkLLM is an open, evolving project. If you hit a bug, have a feature idea or want to inspect the source:', repo: 'Browse the source code and open issues.', mail: 'Email' },
  },
  de: {
    meta: { title: 'Download | StarkLLM', description: `StarkLLM ${V} für Windows 10 und 11 herunterladen: ein kostenloser Open-Source-KI-Assistent, der aus Ihren Dokumenten auf Ihrem eigenen Computer antwortet. Installer, SHA-256, Einrichtung und Voraussetzungen.` },
    hero: { eyebrow: 'Download', h1: 'StarkLLM herunterladen', lede: 'Kostenlos für Windows 10 und 11. Ihre Dokumente bleiben auf Ihrem Computer.' },
    helpCallout: { h: 'Die Installation klappt nicht?', text: 'StarkLLM bringt seine eigene Engine mit; das einzige weitere Programm ist Ollama für die KI-Modelle, und auch das kann StarkLLM für Sie installieren. Die Hilfe-Seite hat eine Checkliste mit einem Test für jeden Schritt und Lösungen für die häufigsten Probleme.', link: 'Hilfe & Problemlösung öffnen' },
    release: {
      h2: 'Inhalt der Version',
      facts: [
        ['Version', `v${V} für Windows (alles enthalten; nur Ollama kommt dazu, und StarkLLM kann es installieren)`],
        ['Lizenz', 'Apache 2.0 (Open Source)'],
        ['Größe des Installers', `${mb(SETUP, 'de-DE')} MB (${bytes(SETUP, 'de-DE')} Bytes)`],
        ...(PORTABLE ? [['Größe der portablen App', `${mb(PORTABLE, 'de-DE')} MB (${bytes(PORTABLE, 'de-DE')} Bytes)`]] : []),
      ],
      installer: `Installer v${V} herunterladen (.exe)`,
      portable: 'Portable (.exe)',
      github: 'GitHub',
      shaH: 'SHA-256-Prüfsummen',
      shaLede: 'Um vor dem Start zu prüfen, ob die Datei vollständig und unverändert ist, vergleichen Sie die SHA-256-Prüfsumme Ihres Downloads:',
      setupLabel: `StarkLLM-v${V}-Setup.exe (Windows-Installer)`,
      portableLabel: `StarkLLM-v${V}-Portable.exe (portable Programmdatei)`,
      verify: 'Prüfen in PowerShell:',
    },
    setup: {
      h2: 'Einrichtung',
      intro: 'StarkLLM bringt seine eigene Engine mit; Docker Desktop und WSL2 sind nicht nötig. Der erste Start lädt die KI-Modelle, die noch fehlen (etwa 3 bis 10 GB), und, wenn Sie es erlauben, Ollama; spätere Starts dauern Sekunden. Schon installiert (2.0.7 oder neuer)? Einstellungen › Über StarkLLM › Nach Updates suchen › Herunterladen und installieren.',
      steps: [
        { t: 'StarkLLM-Installer ausführen', v: `Laden Sie StarkLLM-v${V}-Setup.exe herunter und starten Sie sie. Der Installer enthält die Engine und legt Desktop-Verknüpfungen an.` },
        { t: 'StarkLLM starten', v: 'Klicken Sie auf die StarkLLM-Verknüpfung. Die App startet ihre Engine und prüft Ollama.' },
        { t: 'Ollama installieren, falls es fehlt', v: 'Ist Ollama nicht installiert, bietet das Fenster „Ollama für mich installieren“ an: StarkLLM lädt den offiziellen Installer von ollama.com (etwa 2 GB), prüft seine Signatur und führt ihn aus; Administratorrechte sind nicht nötig. Sie können Ollama auch selbst von ollama.com installieren.' },
        { t: 'Den ersten Start abwarten', v: 'StarkLLM lädt die KI-Modelle (ein Chatmodell der qwen3-Familie, das StarkLLM passend zur Hardware dieses Computers wählt, und nomic-embed-text; passende Modelle, die Sie in Ollama schon haben, werden verwendet), zeigt den Fortschritt und öffnet sich dann im eigenen Fenster. Fehlt etwas, sagt das Fenster, was fehlt und wie Sie es beheben (Protokolle: %APPDATA%\\StarkLLM\\engine.log und engine-native.log).' },
        { t: 'Einen Arbeitsbereich anlegen und ein Dokument hinzufügen', v: 'StarkLLM meldet Sie als Benutzer dieses Computers an; ein Online-Konto müssen Sie nicht anlegen. Legen Sie einen Arbeitsbereich an, fügen Sie ein Dokument hinzu und stellen Sie eine Frage dazu.' },
      ],
    },
    prereq: {
      h2: 'Checkliste der Voraussetzungen',
      lede: 'Bevor Sie StarkLLM starten, prüfen Sie, ob Folgendes vorhanden ist:',
      items: [
        ['Betriebssystem', 'Windows 10 oder 11 (64 Bit). Mac: demnächst. Die Mac-Version ist in den letzten Tests und erscheint bald, signiert mit unserem Apple-Entwicklerzertifikat.'],
        ['Software', 'Nur Ollama, für die KI-Modelle. StarkLLM kann die offizielle Version für Sie installieren („Ollama für mich installieren“), oder Sie laden es von ollama.com. Docker Desktop und WSL2 sind seit v2.2 nicht mehr nötig.'],
        ['Modelle und Speicherplatz', 'Werden beim ersten Start automatisch geladen (etwa 3 bis 10 GB). Halten Sie mindestens 15 GB freien Speicherplatz bereit.'],
        ['Hardware', 'Mindestens 8 GB RAM, empfohlen 16 GB. Eine Grafikkarte ist optional, aber dringend empfohlen: Eine mit mindestens 6 GB eigenem Speicher macht Antworten deutlich schneller. Seit v2.3 lässt StarkLLM Ollama auch integrierte Grafik von AMD Radeon und Intel Arc/Iris nutzen. StarkLLM wählt das KI-Modell passend zum Computer; das Handbuch nennt, welches.'],
        ['Unterstützte Formate', 'Dokumente: PDF, Word (DOCX, mit Tabellen), Excel (XLSX), PowerPoint (PPTX), EPUB, TXT, Markdown, CSV, JSON, XML, HTML, Protokolldateien (Logs) und Bilder (PNG, JPG, WEBP, TIFF, mit OCR), bis 100 MB. Aufnahmen: MP3, M4A, WAV, OGG, FLAC, die Tonspur von MP4-, MOV- und MKV-Videos und mehr, bis 500 MB.'],
      ],
    },
    smart: {
      h2: 'Codesignatur: So prüfen Sie den Installer',
      text: 'Seit v2.1.2 sind der Installer, StarkLLM.exe und das Deinstallationsprogramm mit einem Codesignatur-Zertifikat von Certum signiert, ausgestellt auf „Open Source Developer Christian Stark“, mit Zeitstempel. Mit der Signatur kann Windows den Herausgeber überprüfen, und sie zeigt, dass die Dateien nach dem Signieren nicht verändert wurden. Die eingebaute Update-Funktion installiert nur Updates, die mit diesem Namen signiert sind.',
      checkH: 'Signatur selbst prüfen',
      check: [
        `Klicken Sie mit der rechten Maustaste auf den heruntergeladenen Installer (StarkLLM-v${V}-Setup.exe) und wählen Sie „Eigenschaften“.`,
        'Öffnen Sie die Registerkarte „Digitale Signaturen“. Als Signaturgeber muss „Open Source Developer Christian Stark“ stehen.',
        'Markieren Sie die Signatur und klicken Sie auf „Details“. Windows muss „Diese digitale Signatur ist gültig.“ anzeigen.',
      ],
      dlls: 'Einige Teile aus anderen Projekten (DLL-Dateien) sind nicht von uns signiert. Das ist so beabsichtigt: Installer, StarkLLM.exe, Deinstallationsprogramm und die Programmdateien der Engine sind signiert.',
      warnH: 'Windows warnt trotzdem (SmartScreen oder Smart App Control)?',
      warn: 'Mit der Signatur kann Windows den Herausgeber überprüfen, kann aber trotzdem vor einer Datei warnen, die es noch selten gesehen hat. Prüfen Sie den Herausgebernamen wie oben beschrieben und vergleichen Sie die SHA-256-Prüfsumme. Stimmen beide, können Sie fortfahren (bei SmartScreen: „Weitere Informationen“, dann „Trotzdem ausführen“). Steht dort ein anderer Name, fehlt die Registerkarte „Digitale Signaturen“ oder stimmt die Prüfsumme nicht, führen Sie die Datei nicht aus: Laden Sie sie erneut von dieser Seite herunter und schreiben Sie uns an info@starkllm.com. Schalten Sie Smart App Control, SmartScreen oder andere Sicherheitseinstellungen nicht ab, um StarkLLM zu installieren.',
    },
    notes: { h: 'Wichtige Hinweise', items: ['StarkLLM ist kostenlos und quelloffen (Apache 2.0), für private, wissenschaftliche und gewerbliche Nutzung.', 'Bereitgestellt „wie besehen“ ohne jegliche Gewährleistung oder Haftung.'] },
    walk: {
      h2: 'Rundgang durch die Anwendung',
      lede: 'So sieht StarkLLM auf Ihrem Computer aus, Schritt für Schritt.',
      steps: [
        { t: 'Schritt 1: Wissensdatenbank und Arbeitsbereiche', v: 'Binden Sie lokale Ordner ein, um Dokumente in eine dauerhafte Wissensdatenbank zu indexieren.', kind: 'kb', alt: 'StarkLLM-Konfiguration der Wissensdatenbank' },
        { t: 'Schritt 2: Chat mit Ihren Dokumenten', v: 'Jede Antwort zeigt, aus welcher Datei sie stammt.', kind: 'chat', alt: 'StarkLLM-Chat mit Dokumentbezug' },
        { t: 'Schritt 3: Quellen zum Nachprüfen', v: 'Klicken Sie unter einer Antwort auf eine Quelle, um die Textstellen wörtlich zu lesen und das Dokument auf dieser Seite zu öffnen.', kind: 'sources', alt: 'Die Textstellen, auf denen eine Antwort beruht, wörtlich angezeigt, mit Link zur Seite' },
        { t: 'Schritt 4: Sichere lokale Tools', v: 'Prüfen, ändern und bestätigen Sie Tool-Aufrufe des Modells direkt im Chat.', kind: 'tool' },
        { t: 'Schritt 5: 23 Farbschemata', v: 'Wechseln Sie sofort zwischen Kritzel-Nacht, Papier, Hoher Kontrast dunkel und weiteren.', kind: 'appearance', alt: 'StarkLLM-Einstellungen und Auswahl der Farbschemata' },
      ],
    },
    faq: {
      h2: 'Häufige Fragen',
      items: [
        ['Verlassen meine Daten meinen Computer?', 'StarkLLM ist darauf ausgelegt, Ihre Daten auf Ihrem Rechner zu halten. Ihre Dokumente liegen auf Ihrem Computer, und die KI läuft über Ollama auf Ihrem Computer. Nichts verlässt Ihren Computer, außer Sie schalten eine optionale Online-Funktion ein: Websuche, eine Web-Aufgabe, einen Cloud-Modellanbieter, einen Import aus dem Web, Marktpreise, das Handy unterwegs (direkt oder über das StarkLLM-Relay) oder die Update-Prüfung; die Datenschutz-Seite nennt sie alle. Einstellungen › Datenschutz & Netzwerk listet jede Verbindung auf, die StarkLLM herstellt, und die Stufe „Offline“ des Privatsphäre-Schalters lehnt sie alle ab. Befehle, die Sie im Terminal erlauben, und Werkzeug-Server, die Sie hinzufügen, laufen als Ihre eigenen Programme und stehen nicht in der Liste.'],
        ['Gibt es eine App für mein Handy?', 'Ja, für Android, als Vorschau. Sie arbeitet mit StarkLLM auf Ihrem Computer zusammen. Die Android-App ist bei Google Play in einer Testphase. Senden Sie Ihre E-Mail-Adresse an info@starkllm.com, dann erhalten Sie den Link.'],
        ['Ist StarkLLM kostenlos?', 'Ja. Es ist kostenlos und quelloffen unter Apache 2.0 für private, wissenschaftliche und gewerbliche Nutzung. Keine Abos, keine Telemetrie, keine versteckten Stufen. Bereitgestellt „wie besehen“ ohne Gewährleistung.'],
        ['Warum können Antworten langsam sein?', 'Das Tempo hängt von Ihrer Hardware ab. Ohne eigene Grafikkarte rechnet die KI auf dem Hauptprozessor, was deutlich langsamer ist. Eine Grafikkarte mit mindestens 6 GB eigenem Speicher macht Antworten deutlich schneller.'],
        ['Ist der Installer signiert? Was, wenn SmartScreen oder Smart App Control warnt?', 'Ja. Seit v2.1.2 sind der Installer, StarkLLM.exe und das Deinstallationsprogramm von „Open Source Developer Christian Stark“ signiert, damit Windows den Herausgeber überprüfen kann. Warnt Windows trotzdem, prüfen Sie den Herausgebernamen (Rechtsklick auf den Installer, Eigenschaften, Digitale Signaturen) und vergleichen Sie die SHA-256-Prüfsumme auf dieser Seite. Führen Sie die Datei nur aus, wenn beides stimmt. Schalten Sie Smart App Control und andere Sicherheitseinstellungen nicht ab.'],
        ['Welche Hardware brauche ich?', 'Mindestens 8 GB RAM (empfohlen 16 GB) und 15 GB freien Speicherplatz. StarkLLM wählt das KI-Modell passend zu Ihrem Computer: qwen3:4b auf dem Hauptprozessor oder mit einer Grafikkarte bis 10 GB eigenem Speicher, qwen3:8b ab 11 GB, qwen3:14b ab 20 GB.'],
        ['Was ist der Unterschied zwischen normalem Chat und Dokument-Chat?', 'Der normale Chat nutzt nur das vortrainierte Wissen des Modells. Der Dokument-Chat durchsucht zuerst Ihre Dokumente, gibt die passenden Textstellen an das Modell und antwortet mit überprüfbaren Quellenangaben.'],
        ['Was ist der Unterschied zwischen Dokumenten im Arbeitsbereich und der Wissensdatenbank?', 'Dokumente im Arbeitsbereich sind auf ein Projekt beschränkt. Die Wissensdatenbank ist ein dauerhafter, globaler Ordner auf Ihrem Rechner, auf den jeder Chat zugreifen kann.'],
        ['Das Fenster zeigt „StarkLLM konnte nicht gestartet werden“. Was tun?', 'StarkLLM startet seine eigene Engine und Ollama. Scheitert ein Schritt, listet das Fenster auf, was fehlt (zum Beispiel Ollama nicht installiert, ein belegter Port (ein anderes Programm nutzt dieselbe Verbindung), eine von Windows blockierte Programmdatei oder ein Engine-Fehler mit den letzten Protokollzeilen), und bietet „Erneut versuchen“ an. Die Protokolle liegen in %APPDATA%\\StarkLLM (engine.log, für die Engine engine-native.log). Die Hilfe-Seite nennt die Lösungen.'],
        ['Was, wenn die App startet, aber der Chat keine Verbindung hat?', 'Der Chat braucht Ollama. Zeigte das Fenster „StarkLLM läuft ohne KI-Laufzeit“, installieren oder starten Sie Ollama und klicken Sie auf „Erneut versuchen“; StarkLLM lädt dann die Modelle (ein qwen3-Chatmodell passend zur Hardware des Computers und nomic-embed-text). Die Engine erreicht Ollama auf Ihrem Computer unter 127.0.0.1:11434.'],
        ['Kann ich den Quellcode einsehen?', 'Ja. StarkLLM ist vollständig quelloffen auf GitHub unter StarkChristian/StarkLLM, lizenziert unter Apache 2.0.'],
        ['Wohin kann ich Feedback senden oder beitragen?', 'Wir freuen uns über Rückmeldungen. Schreiben Sie an info@starkllm.com oder eröffnen Sie auf GitHub ein Issue.'],
      ],
    },
    terminal: {
      h2: 'Installation über das Terminal',
      lede: 'Eine Zeile in PowerShell lädt das neueste Release von GitHub, prüft die SHA-256-Prüfsumme und die Signatur (Christian Stark, Certum) und installiert StarkLLM erst dann für Ihren Benutzer. Ohne Administratorrechte.',
      winH: 'Windows (PowerShell)',
      safeH: 'Sicherer: herunterladen, lesen, dann ausführen',
      safeText: `Laden Sie das Skript herunter, lesen Sie es und führen Sie es dann aus. Die Optionen stehen im Skript selbst und auf seiner GitHub-Seite.`,
      macH: 'macOS',
      soon: 'Demnächst',
      macText: 'Die Mac-Version ist in den letzten Tests und erscheint bald, signiert mit unserem Apple-Entwicklerzertifikat.',
      copy: 'Kopieren',
      copied: 'Kopiert',
      docs: 'Was das Skript prüft, Schritt für Schritt (GitHub)',
    },
    contribute: { h2: 'Mitwirken und Verbesserungen vorschlagen', text: 'StarkLLM ist ein offenes, sich ständig weiterentwickelndes Projekt. Wenn Sie einen Fehler finden, eine Idee haben oder den Quellcode einsehen möchten:', repo: 'Quellcode ansehen und Issues eröffnen.', mail: 'E-Mail' },
  },
} as const;

// Other languages: src/i18n/langs/<lang>/download.ts (default export, same shape as the English object).
// "Mac: coming soon" in the checklist becomes the Mac requirements once the release has a Mac download (release290.ts).
export const download = macNow({ ...downloadBase, ...byLang(import.meta.glob('./langs/*/download.ts', { eager: true, import: 'default' }), downloadBase.en, 'download') }) as unknown as Record<Lang, typeof downloadBase.en>;
