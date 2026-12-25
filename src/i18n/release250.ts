import type { Lang } from './ui';
// What StarkLLM 2.5.0 added (2.4.0 was folded into it), for the home, product and download pages, in all six languages.
// These features are still in the app; the 2.6.0 news is in release260.ts and is shown above them.
// A language without an entry here simply does not show these sections until it is translated.
// Source of truth: RELEASE_NOTES.md (2.6.0, 2.5.0, 2.4.0), docs/android-companion.md, docs/phone-away.md and
// docs/privacy-network.md of the app repo. Keep every claim exactly true. Since 2.6.0 the phone also works away from
// home, but only for a phone the user allowed, through the StarkLLM relay, encrypted from the phone to the PC.

type Item = { icon: string; title: string; text: string; badge?: string };
type KV = { k: string; v: string };

const en = {
  hero: {
    news: 'Tasks and more: web tasks, help with code, your phone',
    chips: ['Runs on your Windows PC', 'Built to ask before it acts', 'No telemetry', 'Free · Apache 2.0'],
  },
  news: {
    tag: 'Tasks and more',
    h2: 'StarkLLM now does tasks for you.',
    lede: 'On websites, in a project folder and from your phone. You see every step, and it is built to ask before important steps. Your documents and the AI model stay on your computer.',
    items: [
      { icon: 'web', title: 'Web tasks in its own browser window', text: 'StarkLLM opens its own browser window and works on websites, for example to find the cheapest flight on a day. You see every step. It is built to ask before important steps; this is no guarantee, so watch the task and use Stop. It is built to leave sign-ins, payments and "are you a robot" checks to you. A task can be repeated daily or weekly.' },
      { icon: 'terminal', title: 'Help with code in a project folder', text: 'Choose a folder with "Terminal": StarkLLM reads and changes files there and runs PowerShell commands. Every change is shown first, every command that can change something runs only after your yes, and "Undo the file changes" puts the files back.' },
      { icon: 'image', title: 'Questions about an image', text: 'Paste a screenshot or choose a photo, and a vision model on your computer answers. The image is made smaller, its hidden data (place, camera) is removed, and it is not stored.' },
      { icon: 'audio', title: 'Recordings become documents', text: 'Meetings, lectures and voice memos are written down on your computer with times, by Whisper large-v3-turbo (downloaded once, about 1.6 GB). Then you ask about them like about any document.' },
      { icon: 'compare', title: 'Two models side by side', text: '"Compare models" asks a second local model the same question. You keep the better answer.' },
      { icon: 'export', title: 'Word and PDF, with sources', text: 'Save a whole chat or a single answer as a Word document or a PDF, with the sources it is based on.' },
      { icon: 'plug', title: 'Your own tool servers (MCP)', text: 'Add MCP servers that run on your computer in Settings › Local Tools. Every tool is off until you turn it on. Each call waits for your yes in the chat, unless you allowed a reading tool without asking until StarkLLM is closed; tools that change, run, send or delete something ask every time.' },
      { icon: 'phone', title: 'Your Android phone', badge: 'Preview', text: 'Pair the StarkLLM app for Android by QR code, then ask about your documents, send photos of letters and see your deadlines. At home over your home network; away from home only if you allow it for that phone, directly or through the StarkLLM relay. Always encrypted from the phone to your computer. Per phone you choose: ask only, also send documents, or also manage this computer.' },
      { icon: 'search', title: 'Web search with fallback engines', text: 'When you turn on web search, your question goes to DuckDuckGo. Only if it does not answer, StarkLLM asks Startpage, then Mojeek, and Wikipedia\'s public search as the last resort: one at a time, never several at once.' },
    ] as Item[],
    note: 'Web tasks and the terminal work best with a local model of 14B or more (for example qwen3:14b); small 7B models stop safely but finish few tasks.',
    more: 'How the new features work',
  },
  product: {
    tasks: {
      tag: 'Web tasks · Terminal',
      h2: 'Tasks it does for you',
      lede: 'StarkLLM can now act, not only answer. It shows what it is about to do and is built to ask before important steps.',
      web: {
        h3: 'Web tasks',
        items: [
          { k: 'Its own browser window', v: 'Start a "Web task" in the chat. StarkLLM opens a separate browser window and you watch every step. "Take over" lets you work in the window yourself and hand it back.' },
          { k: 'Built to ask first', v: 'StarkLLM is built to ask before important steps. This is no guarantee: watch the task and use Stop. It is also built to ask before it opens sensitive sites and to keep adult sites closed.' },
          { k: 'Some steps are meant for you', v: 'StarkLLM is built to leave sign-ins, payments and "are you a robot" checks to you.' },
          { k: 'Again tomorrow', v: 'Save the page to the workspace, keep the task for later or repeat it daily or weekly. A repeated task only looks, and a notification tells you when the answer changed.' },
        ] as KV[],
      },
      terminal: {
        h3: 'Terminal: help with code',
        items: [
          { k: 'One project folder', v: 'Choose a folder with "Terminal". StarkLLM reads and changes files there and runs PowerShell commands. It never leaves that folder and never reads keys or .env files.' },
          { k: 'Your yes for every step', v: 'Every change is shown first, and every command that can change something runs only after your yes. Commands that change Windows or its security are refused.' },
          { k: 'Undo', v: '"Undo the file changes" puts the files back as they were.' },
        ] as KV[],
      },
      note: 'Web tasks and the terminal work best with a local model of 14B or more (for example qwen3:14b); small 7B models stop safely but finish few tasks.',
    },
    more: {
      tag: 'Also included',
      h2: 'More ways to work with your files',
      icons: ['image', 'audio', 'compare', 'export', 'plug', 'search'],
    },
    phone: {
      tag: 'Android · preview',
      h2: 'Your phone joins in',
      lede: 'The StarkLLM app for Android works together with your computer. The documents and the AI model stay on the computer; the phone asks, sends photos of letters and shows your deadlines. The Android app is a preview, and the iPhone app is coming soon. At home it connects over your home network; away from home only if you allow it for that phone.',
      items: [
        { k: 'Paired by QR code', v: 'Settings › Phone shows a QR code. A phone reaches your computer only after it was paired, and it stays paired until you remove it, or until the StarkLLM account on the computer that paired it signs out or changes its password. Pairing works at home only, never through the relay.' },
        { k: 'At home: direct and encrypted', v: 'At home the phone connects over your home network. The connection is encrypted, and the phone accepts only your computer\'s own certificate, fixed at pairing, so no other device on your Wi-Fi can pose as your computer.' },
        { k: 'Away from home: only if you allow it', v: 'In Settings › Phone you can turn on "Also away from home (directly or through the relay)" for each phone. That phone can then reach your computer from any network: a direct encrypted connection is tried first, and the StarkLLM relay (relay.starkllm.com) is the fallback. It is off by default. The phone then shows "Connected · away · direct" or "Connected · away · via relay".' },
        { k: 'What the relay sees', v: 'The encryption runs from the phone to your computer with the same certificate as at home, so the relay passes on encrypted bytes only: no question, answer, document, device token or account. It stores and logs no content. It sees which computer a connection is for, when, how much data flows and the IP addresses of the phone and the computer (used only against misuse, not stored), and it keeps a random ID and a hash of a secret for each computer.' },
        { k: 'No web search, no cloud models', v: 'A question from the phone is answered on your computer: no web search and no cloud models, also away from home. The Offline and Confidential levels on the computer close the link and the connection to the relay.' },
        { k: 'Several accounts on one computer', v: 'Each phone belongs to the StarkLLM account that showed its QR code.' },
      ] as KV[],
      levelsH: 'Per phone, you choose what it may do',
      levels: [
        { k: 'Ask only', v: 'Reads workspaces, chats, the inbox and deadlines, and asks questions. It does not send documents or change deadlines.' },
        { k: 'Ask, send and tidy up', v: 'Also sends photos and documents, marks deadlines as done and can delete chats.' },
        { k: 'Ask, send and manage this PC', v: 'Also starts a backup and can switch StarkLLM to Offline. The phone asks for your fingerprint first.' },
      ] as KV[],
      note: 'The Android app is a preview. Away from home, a direct encrypted connection is tried first and the relay is the fallback; a direct connection depends on the networks and is not always possible. Away from home needs the computer on and StarkLLM running. The relay allows up to 16 phone connections at the same time and 200 MB per minute for each computer, and closes a connection after 6 minutes without any traffic.',
    },
  },
};

const de: typeof en = {
  hero: {
    news: 'Aufgaben und mehr: Web-Aufgaben, Hilfe beim Code, Ihr Handy',
    chips: ['Läuft auf Ihrem Windows-PC', 'So gebaut, dass es vorher fragt', 'Keine Telemetrie', 'Kostenlos · Apache 2.0'],
  },
  news: {
    tag: 'Aufgaben und mehr',
    h2: 'StarkLLM erledigt jetzt Aufgaben für Sie.',
    lede: 'Auf Websites, in einem Projektordner und vom Handy aus. Sie sehen jeden Schritt, und StarkLLM ist so gebaut, dass es vor wichtigen Schritten fragt. Ihre Dokumente und das KI-Modell bleiben auf Ihrem Computer.',
    items: [
      { icon: 'web', title: 'Web-Aufgaben im eigenen Browserfenster', text: 'StarkLLM öffnet ein eigenes Browserfenster und arbeitet auf Websites, zum Beispiel um den günstigsten Flug an einem Tag zu finden. Sie sehen jeden Schritt. StarkLLM ist so gebaut, dass es vor wichtigen Schritten fragt; das ist keine Garantie, beobachten Sie die Aufgabe und nutzen Sie „Stoppen“. Es ist so gebaut, dass es Anmeldungen, Zahlungen und „Sind Sie ein Roboter?“-Prüfungen Ihnen überlässt. Eine Aufgabe lässt sich täglich oder wöchentlich wiederholen.' },
      { icon: 'terminal', title: 'Hilfe beim Code in einem Projektordner', text: 'Wählen Sie mit „Terminal“ einen Ordner: StarkLLM liest und ändert dort Dateien und führt PowerShell-Befehle aus. Jede Änderung wird zuerst gezeigt, jeder Befehl, der etwas verändern kann, läuft erst nach Ihrem Ja, und „Dateiänderungen rückgängig machen“ stellt die Dateien wieder her.' },
      { icon: 'image', title: 'Fragen zu einem Bild', text: 'Fügen Sie einen Screenshot ein oder wählen Sie ein Foto, und ein Bildmodell auf Ihrem Computer antwortet. Das Bild wird verkleinert, seine versteckten Daten (Ort, Kamera) werden entfernt, und es wird nicht gespeichert.' },
      { icon: 'audio', title: 'Aufnahmen werden zu Dokumenten', text: 'Besprechungen, Vorlesungen und Sprachmemos werden auf Ihrem Computer mit Zeitangaben aufgeschrieben, von Whisper large-v3-turbo (einmalig geladen, etwa 1,6 GB). Danach fragen Sie dazu wie zu jedem anderen Dokument.' },
      { icon: 'compare', title: 'Zwei Modelle nebeneinander', text: '„Modelle vergleichen“ stellt einem zweiten lokalen Modell dieselbe Frage. Sie behalten die bessere Antwort.' },
      { icon: 'export', title: 'Word und PDF, mit Quellen', text: 'Speichern Sie einen ganzen Chat oder eine einzelne Antwort als Word-Dokument oder PDF, mit den Quellen, auf denen sie beruht.' },
      { icon: 'plug', title: 'Eigene Tool-Server (MCP)', text: 'Fügen Sie unter Einstellungen › Lokale Werkzeuge MCP-Server hinzu, die auf Ihrem Computer laufen. Jedes Werkzeug ist aus, bis Sie es einschalten. Jeder Aufruf wartet auf Ihr Ja im Chat, außer Sie haben ein lesendes Werkzeug ohne Nachfrage erlaubt, bis StarkLLM geschlossen wird; Werkzeuge, die etwas ändern, ausführen, senden oder löschen, fragen jedes Mal.' },
      { icon: 'phone', title: 'Ihr Android-Handy', badge: 'Vorschau', text: 'Koppeln Sie die StarkLLM-App für Android per QR-Code, dann fragen Sie zu Ihren Dokumenten, senden Fotos von Briefen und sehen Ihre Fristen. Zu Hause über Ihr Heimnetz; unterwegs nur, wenn Sie es für dieses Handy erlauben, direkt oder über das StarkLLM-Relay. Immer verschlüsselt vom Handy bis zu Ihrem Computer. Je Handy wählen Sie: nur fragen, auch Dokumente senden oder auch diesen Computer verwalten.' },
      { icon: 'search', title: 'Websuche mit Ersatz-Suchmaschinen', text: 'Wenn Sie die Websuche einschalten, geht Ihre Frage an DuckDuckGo. Nur wenn dort keine Antwort kommt, fragt StarkLLM Startpage, dann Mojeek und als letzte Möglichkeit die öffentliche Suche von Wikipedia: immer nur eine, nie mehrere zugleich.' },
    ],
    note: 'Web-Aufgaben und das Terminal funktionieren am besten mit einem lokalen Modell ab 14B (zum Beispiel qwen3:14b); kleine 7B-Modelle halten sicher an, schaffen aber nur wenige Aufgaben.',
    more: 'So funktionieren die neuen Funktionen',
  },
  product: {
    tasks: {
      tag: 'Web-Aufgaben · Terminal',
      h2: 'Aufgaben, die StarkLLM für Sie erledigt',
      lede: 'StarkLLM kann jetzt handeln, nicht nur antworten. Es zeigt, was es als Nächstes tun will, und ist so gebaut, dass es vor wichtigen Schritten fragt.',
      web: {
        h3: 'Web-Aufgaben',
        items: [
          { k: 'Ein eigenes Browserfenster', v: 'Starten Sie im Chat eine „Web-Aufgabe“. StarkLLM öffnet ein separates Browserfenster, und Sie sehen jeden Schritt. Mit „Selbst übernehmen“ arbeiten Sie selbst im Fenster und geben es danach zurück.' },
          { k: 'So gebaut, dass es zuerst fragt', v: 'StarkLLM ist so gebaut, dass es vor wichtigen Schritten fragt. Das ist keine Garantie: Beobachten Sie die Aufgabe und nutzen Sie „Stoppen“. Es ist auch so gebaut, dass es fragt, bevor es heikle Seiten öffnet, und Seiten für Erwachsene geschlossen lässt.' },
          { k: 'Manche Schritte sind für Sie gedacht', v: 'StarkLLM ist so gebaut, dass es Anmeldungen, Zahlungen und „Sind Sie ein Roboter?“-Prüfungen Ihnen überlässt.' },
          { k: 'Morgen noch einmal', v: 'Speichern Sie die Seite im Arbeitsbereich, bewahren Sie die Aufgabe für später auf oder wiederholen Sie sie täglich oder wöchentlich. Eine wiederholte Aufgabe schaut nur nach, und eine Benachrichtigung zeigt, wenn sich die Antwort geändert hat.' },
        ],
      },
      terminal: {
        h3: 'Terminal: Hilfe beim Code',
        items: [
          { k: 'Ein Projektordner', v: 'Wählen Sie mit „Terminal“ einen Ordner. StarkLLM liest und ändert dort Dateien und führt PowerShell-Befehle aus. Es verlässt diesen Ordner nie und liest keine Schlüssel und keine .env-Dateien.' },
          { k: 'Ihr Ja für jeden Schritt', v: 'Jede Änderung wird zuerst gezeigt, und jeder Befehl, der etwas verändern kann, läuft erst nach Ihrem Ja. Befehle, die Windows oder seine Sicherheit verändern, werden abgelehnt.' },
          { k: 'Rückgängig', v: '„Dateiänderungen rückgängig machen“ stellt die Dateien so wieder her, wie sie waren.' },
        ],
      },
      note: 'Web-Aufgaben und das Terminal funktionieren am besten mit einem lokalen Modell ab 14B (zum Beispiel qwen3:14b); kleine 7B-Modelle halten sicher an, schaffen aber nur wenige Aufgaben.',
    },
    more: {
      tag: 'Außerdem dabei',
      h2: 'Mehr Möglichkeiten mit Ihren Dateien',
      icons: ['image', 'audio', 'compare', 'export', 'plug', 'search'],
    },
    phone: {
      tag: 'Android · Vorschau',
      h2: 'Ihr Handy macht mit',
      lede: 'Die StarkLLM-App für Android arbeitet mit Ihrem Computer zusammen. Die Dokumente und das KI-Modell bleiben auf dem Computer; das Handy fragt, sendet Fotos von Briefen und zeigt Ihre Fristen. Die Android-App ist eine Vorschau, und die iPhone-App erscheint in Kürze. Zu Hause verbindet sie sich über Ihr Heimnetz, unterwegs nur, wenn Sie es für dieses Handy erlauben.',
      items: [
        { k: 'Gekoppelt per QR-Code', v: 'Einstellungen › Telefon zeigt einen QR-Code. Ein Handy erreicht Ihren Computer erst, wenn es gekoppelt wurde, und bleibt gekoppelt, bis Sie es entfernen oder bis sich das StarkLLM-Konto am Computer, mit dem es gekoppelt wurde, abmeldet oder dessen Passwort geändert wird. Gekoppelt wird nur zu Hause, nie über das Relay.' },
        { k: 'Zu Hause: direkt und verschlüsselt', v: 'Zu Hause verbindet sich das Handy über Ihr Heimnetz. Die Verbindung ist verschlüsselt, und das Handy akzeptiert nur das eigene Zertifikat Ihres Computers, das beim Koppeln festgelegt wird. So kann sich kein anderes Gerät im WLAN als Ihr Computer ausgeben.' },
        { k: 'Unterwegs: nur, wenn Sie es erlauben', v: 'Je Handy erlaubt Einstellungen › Telefon › „Auch unterwegs (direkt oder über das Relay)“, dass es Ihren Computer aus jedem Netz erreicht: Zuerst wird eine direkte verschlüsselte Verbindung versucht, das StarkLLM-Relay (relay.starkllm.com) ist der Ersatzweg. Standardmäßig ist das aus. Das Handy zeigt dann „Verbunden · unterwegs · direkt“ oder „Verbunden · unterwegs · über das Relay“.' },
        { k: 'Was das Relay sieht', v: 'Die Verschlüsselung reicht vom Handy bis zu Ihrem Computer, mit demselben Zertifikat wie zu Hause. Das Relay leitet daher nur verschlüsselte Daten weiter: keine Frage, keine Antwort, kein Dokument, kein Zugangsschlüssel des Handys und kein Konto. Es speichert und protokolliert keine Inhalte. Es sieht, für welchen Computer eine Verbindung bestimmt ist, wann sie entsteht, wie viele Daten fließen und die IP-Adressen von Handy und Computer (nur gegen Missbrauch genutzt, nicht gespeichert), und bewahrt je Computer eine zufällige Kennung und einen Hash eines Geheimnisses auf.' },
        { k: 'Keine Websuche, keine Cloud-Modelle', v: 'Eine Frage vom Handy wird auf Ihrem Computer beantwortet: keine Websuche und keine Cloud-Modelle, auch unterwegs nicht. Die Stufen „Offline“ und „Vertraulich“ am Computer trennen die Handy-Verbindung und die Verbindung zum Relay.' },
        { k: 'Mehrere Konten auf einem Computer', v: 'Jedes Handy gehört zu dem StarkLLM-Konto, das seinen QR-Code angezeigt hat.' },
      ],
      levelsH: 'Je Handy wählen Sie, was es darf',
      levels: [
        { k: 'Nur fragen', v: 'Liest Arbeitsbereiche, Chats, Posteingang und Fristen und stellt Fragen. Sendet keine Dokumente und ändert keine Fristen.' },
        { k: 'Fragen, senden, aufräumen', v: 'Sendet außerdem Fotos und Dokumente, markiert Fristen als erledigt und kann Chats löschen.' },
        { k: 'Fragen, senden und diesen PC verwalten', v: 'Startet außerdem eine Sicherung und kann StarkLLM auf „Offline“ stellen. Das Handy fragt vorher nach Ihrem Fingerabdruck.' },
      ],
      note: 'Die Android-App ist eine Vorschau. Unterwegs wird zuerst eine direkte verschlüsselte Verbindung versucht, das Relay ist die Rückfallebene; eine direkte Verbindung hängt von den Netzen ab und ist nicht immer möglich. Unterwegs muss der Computer an sein und StarkLLM laufen. Das Relay erlaubt je Computer bis zu 16 Handy-Verbindungen gleichzeitig und 200 MB pro Minute und schließt eine Verbindung nach 6 Minuten ohne jeden Datenverkehr.',
    },
  },
};

// Spanish, French, Italian and Turkish: formal address (usted, vous, Lei, siz); feature names as in the app
// (frontend/src/i18n/{es,fr,it,tr}.json). Their home.ts still has the older hero and privacy texts, which no longer
// fit 2.5.0 ("nothing leaves your PC" next to web tasks), so these languages also bring the hero headline and text
// and the four privacy promises here; English and German have them in home.ts.
type Extra = {
  heroText?: { h1: string[]; lede: string };
  privacy?: { h2: string; lede: string; items: { title: string; text: string }[] };
};
export type Rel = typeof en & Extra;

const es: Rel = {
  heroText: {
    h1: ['Sus documentos se quedan', 'en su ordenador.', 'El trabajo se hace.'],
    lede: 'StarkLLM lee sus cartas y documentos en su PC con Windows, encuentra en ellos los plazos y los importes y responde a sus preguntas indicando la página de la que sale cada respuesta. Ahora también hace tareas por usted, en sitios web y en una carpeta de proyecto, y está pensado para preguntar antes de los pasos importantes. Los modelos de IA se ejecutan en su ordenador mediante Ollama.',
  },
  hero: {
    news: 'Tareas y más: tareas web, ayuda con código, su teléfono',
    chips: ['Funciona en su PC con Windows', 'Pensado para preguntar antes de actuar', 'Sin telemetría', 'Gratis · Apache 2.0'],
  },
  news: {
    tag: 'Tareas y más',
    h2: 'StarkLLM ahora hace tareas por usted.',
    lede: 'En sitios web, en una carpeta de proyecto y desde su teléfono. Usted ve cada paso, y StarkLLM está pensado para preguntar antes de los pasos importantes. Sus documentos y el modelo de IA se quedan en su ordenador.',
    items: [
      { icon: 'web', title: 'Tareas web en su propia ventana de navegador', text: 'StarkLLM abre su propia ventana de navegador y trabaja en sitios web, por ejemplo para encontrar el vuelo más barato de un día. Usted ve cada paso. Está pensado para preguntar antes de los pasos importantes; no es una garantía, así que vigile la tarea y use «Detener». Está pensado para dejarle a usted los inicios de sesión, los pagos y las comprobaciones «¿es usted un robot?». Una tarea puede repetirse a diario o cada semana.' },
      { icon: 'terminal', title: 'Ayuda con código en una carpeta de proyecto', text: 'Elija una carpeta con «Terminal»: StarkLLM lee y cambia archivos allí y ejecuta comandos de PowerShell. Cada cambio se muestra primero, cada comando que puede cambiar algo se ejecuta solo después de su sí, y «Deshacer los cambios de archivos» devuelve los archivos a su estado anterior.' },
      { icon: 'image', title: 'Preguntas sobre una imagen', text: 'Pegue una captura de pantalla o elija una foto, y responde un modelo de visión en su ordenador. La imagen se reduce, se eliminan sus datos ocultos (lugar, cámara) y no se guarda.' },
      { icon: 'audio', title: 'Las grabaciones se convierten en documentos', text: 'Reuniones, clases y notas de voz se transcriben en su ordenador con marcas de tiempo, mediante Whisper large-v3-turbo (se descarga una vez, unos 1,6 GB). Después puede preguntar sobre ellas como sobre cualquier documento.' },
      { icon: 'compare', title: 'Dos modelos lado a lado', text: '«Comparar modelos» hace la misma pregunta a un segundo modelo local. Usted se queda con la mejor respuesta.' },
      { icon: 'export', title: 'Word y PDF, con fuentes', text: 'Guarde un chat completo o una sola respuesta como documento de Word o PDF, con las fuentes en las que se basa.' },
      { icon: 'plug', title: 'Sus propios servidores de herramientas (MCP)', text: 'En Ajustes › Herramientas locales puede añadir servidores MCP que se ejecutan en su ordenador. Cada herramienta está desactivada hasta que usted la activa. Cada llamada espera su sí en el chat, salvo que haya permitido una herramienta de lectura sin preguntar hasta que se cierre StarkLLM; las herramientas que cambian, ejecutan, envían o borran algo preguntan cada vez.' },
      { icon: 'phone', title: 'Su teléfono Android', badge: 'Vista previa', text: 'Vincule la app StarkLLM para Android con un código QR y luego pregunte sobre sus documentos, envíe fotos de cartas y vea sus plazos. En casa, por la red de su casa; fuera de casa, solo si usted lo permite para ese teléfono, directamente o a través del relé de StarkLLM. Siempre cifrado del teléfono a su ordenador. Para cada teléfono usted elige: solo preguntar, también enviar documentos o también gestionar este ordenador.' },
      { icon: 'search', title: 'Búsqueda web con buscadores de reserva', text: 'Cuando usted activa la búsqueda web, su pregunta va a DuckDuckGo. Solo si no responde, StarkLLM pregunta a Startpage, después a Mojeek y, como último recurso, a la búsqueda pública de Wikipedia: uno cada vez, nunca varios a la vez.' },
    ],
    note: 'Las tareas web y el terminal funcionan mejor con un modelo local de 14B o más (por ejemplo qwen3:14b); los modelos pequeños de 7B se detienen de forma segura, pero completan pocas tareas.',
    more: 'Cómo funcionan las novedades',
  },
  product: {
    tasks: {
      tag: 'Tareas web · Terminal',
      h2: 'Tareas que hace por usted',
      lede: 'StarkLLM ahora puede actuar, no solo responder. Muestra lo que va a hacer y está pensado para preguntar antes de los pasos importantes.',
      web: {
        h3: 'Tareas web',
        items: [
          { k: 'Su propia ventana de navegador', v: 'Inicie una «Tarea web» en el chat. StarkLLM abre una ventana de navegador aparte y usted ve cada paso. Con «Tomar el control» trabaja usted mismo en la ventana y luego se la devuelve.' },
          { k: 'Pensado para preguntar primero', v: 'StarkLLM está pensado para preguntar antes de los pasos importantes. No es una garantía: vigile la tarea y use «Detener». También está pensado para preguntar antes de abrir sitios sensibles y para mantener cerrados los sitios para adultos.' },
          { k: 'Algunos pasos son para usted', v: 'StarkLLM está pensado para dejarle a usted los inicios de sesión, los pagos y las comprobaciones «¿es usted un robot?».' },
          { k: 'Otra vez mañana', v: 'Guarde la página en el espacio de trabajo, conserve la tarea para más tarde o repítala a diario o cada semana. Una tarea repetida solo mira, y una notificación le avisa cuando la respuesta ha cambiado.' },
        ],
      },
      terminal: {
        h3: 'Terminal: ayuda con código',
        items: [
          { k: 'Una carpeta de proyecto', v: 'Elija una carpeta con «Terminal». StarkLLM lee y cambia archivos allí y ejecuta comandos de PowerShell. Nunca sale de esa carpeta y nunca lee claves ni archivos .env.' },
          { k: 'Su sí para cada paso', v: 'Cada cambio se muestra primero, y cada comando que puede cambiar algo se ejecuta solo después de su sí. Los comandos que cambian Windows o su seguridad se rechazan.' },
          { k: 'Deshacer', v: '«Deshacer los cambios de archivos» deja los archivos como estaban.' },
        ],
      },
      note: 'Las tareas web y el terminal funcionan mejor con un modelo local de 14B o más (por ejemplo qwen3:14b); los modelos pequeños de 7B se detienen de forma segura, pero completan pocas tareas.',
    },
    more: { tag: 'También incluido', h2: 'Más formas de trabajar con sus archivos', icons: ['image', 'audio', 'compare', 'export', 'plug', 'search'] },
    phone: {
      tag: 'Android · vista previa',
      h2: 'Su teléfono se suma',
      lede: 'La app StarkLLM para Android trabaja junto con su ordenador. Los documentos y el modelo de IA se quedan en el ordenador; el teléfono pregunta, envía fotos de cartas y muestra sus plazos. La app para Android es una vista previa, y la app para iPhone llegará pronto. En casa se conecta por la red de su casa; fuera de casa, solo si usted lo permite para ese teléfono.',
      items: [
        { k: 'Vinculado con un código QR', v: 'Ajustes › Teléfono muestra un código QR. Un teléfono solo llega a su ordenador después de vincularlo, y sigue vinculado hasta que usted lo quite, o hasta que su cuenta cierre la sesión o cambie su contraseña. Solo se vincula en casa, nunca a través del relé.' },
        { k: 'En casa: directo y cifrado', v: 'En casa el teléfono se conecta a través de la red de su casa. La conexión está cifrada, y el teléfono solo acepta el certificado propio de su ordenador, fijado al vincularlo, así que ningún otro dispositivo de la wifi puede hacerse pasar por su ordenador.' },
        { k: 'Fuera de casa: solo si usted lo permite', v: 'Para cada teléfono, Ajustes › Teléfono › «También fuera de casa (directamente o a través del relé)» le permite llegar a su ordenador desde cualquier red: primero se intenta una conexión directa cifrada, y el relé de StarkLLM (relay.starkllm.com) es la alternativa. Está desactivado por defecto. El teléfono muestra entonces «Conectado · fuera de casa · directo» o «Conectado · fuera de casa · a través del relé».' },
        { k: 'Lo que ve el relé', v: 'El cifrado va del teléfono a su ordenador con el mismo certificado que en casa, así que el relé solo pasa bytes cifrados: ninguna pregunta, respuesta, documento, token del dispositivo ni cuenta. No guarda ni registra contenido. Ve para qué ordenador es una conexión, cuándo, cuántos datos pasan y las direcciones IP del teléfono y del ordenador (solo se usan contra abusos y no se guardan), y guarda para cada ordenador un identificador aleatorio y un hash de un secreto.' },
        { k: 'Sin búsqueda web ni modelos en la nube', v: 'Una pregunta desde el teléfono se responde en su ordenador: sin búsqueda web y sin modelos en la nube, también fuera de casa. Los niveles «Sin conexión» y «Confidencial» en el ordenador cierran el enlace y la conexión con el relé.' },
        { k: 'Varias cuentas en un ordenador', v: 'Cada teléfono pertenece a la cuenta de StarkLLM que mostró su código QR.' },
      ],
      levelsH: 'Para cada teléfono, usted elige qué puede hacer',
      levels: [
        { k: 'Solo preguntar', v: 'Lee espacios de trabajo, chats, la bandeja de entrada y los plazos, y hace preguntas. No envía documentos ni cambia plazos.' },
        { k: 'Preguntar, enviar y ordenar', v: 'También envía fotos y documentos, marca plazos como hechos y puede borrar chats.' },
        { k: 'Preguntar, enviar y gestionar este PC', v: 'Además inicia una copia de seguridad y puede pasar StarkLLM al nivel «Sin conexión». El teléfono pide antes su huella.' },
      ],
      note: 'La app para Android es una vista previa. Fuera de casa, primero se intenta una conexión directa cifrada y el relé es la alternativa; una conexión directa depende de las redes y no siempre es posible. Fuera de casa, el ordenador debe estar encendido y StarkLLM en marcha. El relé admite por ordenador hasta 16 conexiones de teléfono a la vez y 200 MB por minuto, y cierra una conexión tras 6 minutos sin ningún tráfico.',
    },
  },
  privacy: {
    h2: 'Una privacidad que usted puede comprobar',
    lede: 'StarkLLM está hecho para que sus documentos nunca necesiten una nube. Lo que se conecta a internet lo decide usted, y puede verlo.',
    items: [
      { title: 'Los documentos y el modelo se quedan en su ordenador', text: 'Sus documentos, chats y el índice de búsqueda se guardan en su propio disco, y los modelos de lenguaje se ejecutan en su propia CPU o GPU mediante Ollama. La app del teléfono habla con su ordenador; fuera de casa, solo si usted lo permite, directamente o a través del relé de StarkLLM, que solo pasa datos cifrados y no puede leerlos.' },
      { title: 'Sin telemetría', text: 'La app de Windows no tiene telemetría ni ningún SDK de analítica. Este sitio web tampoco usa analítica ni cookies; consulte la política de privacidad.' },
      { title: 'Cada conexión, en una lista', text: 'La búsqueda web, las tareas web, los proveedores de modelos en la nube, las importaciones desde la web (páginas web, YouTube, GitHub), los precios de mercado, el teléfono fuera de casa (relé) y la comprobación de actualizaciones solo funcionan cuando usted los activa o los inicia. Ajustes › Privacidad y red enumera cada conexión que hace StarkLLM; los comandos que usted permite en el Terminal y los servidores de herramientas que añade se ejecutan como sus propios programas y no aparecen en la lista. El chat muestra cuándo una pregunta sale de su ordenador.' },
      { title: 'Interruptor «Totalmente sin conexión»', text: 'Un interruptor deja StarkLLM totalmente sin conexión: se rechaza toda función en línea y se cierra el enlace con su teléfono. Sus documentos, la bandeja de entrada y los modelos locales siguen funcionando.' },
    ],
  },
};

const fr: Rel = {
  heroText: {
    h1: ['Vos documents restent', 'sur votre ordinateur.', 'Le travail se fait.'],
    lede: 'StarkLLM lit vos courriers et vos documents sur votre PC Windows, y trouve les échéances et les montants et répond en indiquant la page d’où provient chaque réponse. Désormais, il accomplit aussi des tâches pour vous, sur des sites web et dans un dossier de projet, et il est conçu pour vous demander avant les étapes importantes. Les modèles d’IA tournent sur votre ordinateur grâce à Ollama.',
  },
  hero: {
    news: 'Tâches et plus : tâches web, aide pour le code, votre téléphone',
    chips: ['Fonctionne sur votre PC Windows', 'Conçu pour demander avant d’agir', 'Aucune télémétrie', 'Gratuit · Apache 2.0'],
  },
  news: {
    tag: 'Tâches et plus',
    h2: 'StarkLLM accomplit désormais des tâches pour vous.',
    lede: 'Sur des sites web, dans un dossier de projet et depuis votre téléphone. Vous voyez chaque étape, et StarkLLM est conçu pour demander avant les étapes importantes. Vos documents et le modèle d’IA restent sur votre ordinateur.',
    items: [
      { icon: 'web', title: 'Des tâches web dans sa propre fenêtre de navigateur', text: 'StarkLLM ouvre sa propre fenêtre de navigateur et travaille sur des sites web, par exemple pour trouver le vol le moins cher un jour donné. Vous voyez chaque étape. Il est conçu pour demander avant les étapes importantes ; ce n’est pas une garantie, surveillez donc la tâche et utilisez « Arrêter ». Il est conçu pour vous laisser les connexions, les paiements et les vérifications « Êtes-vous un robot ? ». Une tâche peut être répétée chaque jour ou chaque semaine.' },
      { icon: 'terminal', title: 'De l’aide pour le code dans un dossier de projet', text: 'Choisissez un dossier avec « Terminal » : StarkLLM y lit et modifie des fichiers et exécute des commandes PowerShell. Chaque modification est d’abord affichée, chaque commande qui peut modifier quelque chose ne s’exécute qu’après votre oui, et « Annuler les modifications des fichiers » remet les fichiers en place.' },
      { icon: 'image', title: 'Des questions sur une image', text: 'Collez une capture d’écran ou choisissez une photo, et un modèle de vision sur votre ordinateur répond. L’image est réduite, ses données cachées (lieu, appareil photo) sont supprimées, et elle n’est pas enregistrée.' },
      { icon: 'audio', title: 'Les enregistrements deviennent des documents', text: 'Réunions, cours et mémos vocaux sont transcrits sur votre ordinateur avec les horodatages, par Whisper large-v3-turbo (téléchargé une fois, environ 1,6 Go). Ensuite, vous les interrogez comme n’importe quel document.' },
      { icon: 'compare', title: 'Deux modèles côte à côte', text: '« Comparer des modèles » pose la même question à un second modèle local. Vous gardez la meilleure réponse.' },
      { icon: 'export', title: 'Word et PDF, avec les sources', text: 'Enregistrez une discussion entière ou une seule réponse en document Word ou en PDF, avec les sources sur lesquelles elle s’appuie.' },
      { icon: 'plug', title: 'Vos propres serveurs d’outils (MCP)', text: 'Dans Paramètres › Outils locaux, ajoutez des serveurs MCP qui tournent sur votre ordinateur. Chaque outil reste désactivé jusqu’à ce que vous l’activiez. Chaque appel attend votre oui dans la discussion, sauf si vous avez autorisé un outil de lecture sans demander jusqu’à la fermeture de StarkLLM ; les outils qui modifient, exécutent, envoient ou suppriment quelque chose demandent à chaque fois.' },
      { icon: 'phone', title: 'Votre téléphone Android', badge: 'Aperçu', text: 'Associez l’application StarkLLM pour Android par code QR, puis posez des questions sur vos documents, envoyez des photos de courriers et consultez vos échéances. À la maison par votre réseau domestique ; hors de chez vous seulement si vous l’autorisez pour ce téléphone, directement ou via le relais StarkLLM. Toujours chiffré du téléphone jusqu’à votre ordinateur. Pour chaque téléphone, vous choisissez : seulement poser des questions, aussi envoyer des documents, ou aussi gérer cet ordinateur.' },
      { icon: 'search', title: 'Recherche web avec moteurs de secours', text: 'Quand vous activez la recherche web, votre question part vers DuckDuckGo. Seulement s’il ne répond pas, StarkLLM interroge Startpage, puis Mojeek, et en dernier recours la recherche publique de Wikipedia : un seul à la fois, jamais plusieurs en même temps.' },
    ],
    note: 'Les tâches web et le terminal fonctionnent au mieux avec un modèle local de 14B ou plus (par exemple qwen3:14b) ; les petits modèles 7B s’arrêtent sans risque, mais terminent peu de tâches.',
    more: 'Comment fonctionnent les nouveautés',
  },
  product: {
    tasks: {
      tag: 'Tâches web · Terminal',
      h2: 'Les tâches qu’il accomplit pour vous',
      lede: 'StarkLLM peut désormais agir, pas seulement répondre. Il montre ce qu’il s’apprête à faire et est conçu pour demander avant les étapes importantes.',
      web: {
        h3: 'Tâches web',
        items: [
          { k: 'Sa propre fenêtre de navigateur', v: 'Lancez une « Tâche web » dans la discussion. StarkLLM ouvre une fenêtre de navigateur distincte et vous suivez chaque étape. « Reprendre la main » vous permet de travailler vous-même dans la fenêtre, puis de la lui rendre.' },
          { k: 'Conçu pour demander d’abord', v: 'StarkLLM est conçu pour demander avant les étapes importantes. Ce n’est pas une garantie : surveillez la tâche et utilisez « Arrêter ». Il est aussi conçu pour demander avant d’ouvrir des sites sensibles et pour garder fermés les sites pour adultes.' },
          { k: 'Certaines étapes vous reviennent', v: 'StarkLLM est conçu pour vous laisser les connexions, les paiements et les vérifications « Êtes-vous un robot ? ».' },
          { k: 'Encore demain', v: 'Enregistrez la page dans l’espace de travail, gardez la tâche pour plus tard ou répétez-la chaque jour ou chaque semaine. Une tâche répétée ne fait que regarder, et une notification vous prévient quand la réponse a changé.' },
        ],
      },
      terminal: {
        h3: 'Terminal : aide pour le code',
        items: [
          { k: 'Un dossier de projet', v: 'Choisissez un dossier avec « Terminal ». StarkLLM y lit et modifie des fichiers et exécute des commandes PowerShell. Il ne quitte jamais ce dossier et ne lit jamais de clés ni de fichiers .env.' },
          { k: 'Votre oui à chaque étape', v: 'Chaque modification est d’abord affichée, et chaque commande qui peut modifier quelque chose ne s’exécute qu’après votre oui. Les commandes qui modifient Windows ou sa sécurité sont refusées.' },
          { k: 'Annuler', v: '« Annuler les modifications des fichiers » remet les fichiers tels qu’ils étaient.' },
        ],
      },
      note: 'Les tâches web et le terminal fonctionnent au mieux avec un modèle local de 14B ou plus (par exemple qwen3:14b) ; les petits modèles 7B s’arrêtent sans risque, mais terminent peu de tâches.',
    },
    more: { tag: 'Également inclus', h2: 'Plus de façons de travailler avec vos fichiers', icons: ['image', 'audio', 'compare', 'export', 'plug', 'search'] },
    phone: {
      tag: 'Android · aperçu',
      h2: 'Votre téléphone s’y met aussi',
      lede: 'L’application StarkLLM pour Android travaille avec votre ordinateur. Les documents et le modèle d’IA restent sur l’ordinateur ; le téléphone pose les questions, envoie des photos de courriers et affiche vos échéances. L’application pour iPhone arrive bientôt, et l’application Android est un aperçu. À la maison, elle se connecte par votre réseau domestique ; hors de chez vous, seulement si vous l’autorisez pour ce téléphone.',
      items: [
        { k: 'Associé par code QR', v: 'Paramètres › Téléphone affiche un code QR. Un téléphone n’accède à votre ordinateur qu’après avoir été associé, et il le reste jusqu’à ce que vous le retiriez, ou jusqu’à ce que son compte se déconnecte ou change de mot de passe. L’association se fait uniquement à la maison, jamais via le relais.' },
        { k: 'À la maison : direct et chiffré', v: 'À la maison, le téléphone se connecte par votre réseau domestique. La connexion est chiffrée, et le téléphone n’accepte que le certificat propre à votre ordinateur, fixé lors de l’association : aucun autre appareil du Wi-Fi ne peut se faire passer pour votre ordinateur.' },
        { k: 'Hors de chez vous : seulement si vous l’autorisez', v: 'Pour chaque téléphone, Paramètres › Téléphone › « Aussi hors de chez vous (directement ou via le relais) » lui permet de joindre votre ordinateur depuis n’importe quel réseau : une connexion directe chiffrée est tentée d’abord, et le relais StarkLLM (relay.starkllm.com) sert de solution de repli. C’est désactivé par défaut. Le téléphone affiche alors « Connecté · hors de chez vous · direct » ou « Connecté · hors de chez vous · via le relais ».' },
        { k: 'Ce que voit le relais', v: 'Le chiffrement va du téléphone jusqu’à votre ordinateur, avec le même certificat qu’à la maison : le relais ne transmet donc que des octets chiffrés, sans question, réponse, document, jeton d’appareil ni compte. Il n’enregistre ni ne journalise aucun contenu. Il voit à quel ordinateur une connexion est destinée, quand, quelle quantité de données passe et les adresses IP du téléphone et de l’ordinateur (utilisées uniquement contre les abus, non enregistrées), et il conserve pour chaque ordinateur un identifiant aléatoire et l’empreinte (hash) d’un secret.' },
        { k: 'Ni recherche web, ni modèles cloud', v: 'Une question posée depuis le téléphone reçoit sa réponse sur votre ordinateur : ni recherche web, ni modèles cloud, hors de chez vous non plus. Les niveaux « Hors ligne » et « Confidentiel » sur l’ordinateur ferment la liaison et la connexion au relais.' },
        { k: 'Plusieurs comptes sur un ordinateur', v: 'Chaque téléphone appartient au compte StarkLLM qui a affiché son code QR.' },
      ],
      levelsH: 'Pour chaque téléphone, vous choisissez ce qu’il peut faire',
      levels: [
        { k: 'Seulement poser des questions', v: 'Lit les espaces de travail, les discussions, la boîte de réception et les échéances, et pose des questions. N’envoie pas de documents et ne modifie pas les échéances.' },
        { k: 'Poser des questions, envoyer et ranger', v: 'Envoie aussi des photos et des documents, marque des échéances comme faites et peut supprimer des discussions.' },
        { k: 'Poser des questions, envoyer et gérer ce PC', v: 'Lance aussi une sauvegarde et peut passer StarkLLM au niveau « Hors ligne ». Le téléphone demande d’abord votre empreinte.' },
      ],
      note: 'L’application Android est un aperçu. Hors de chez vous, une connexion directe chiffrée est tentée d’abord et le relais sert de solution de repli ; une connexion directe dépend des réseaux et n’est pas toujours possible. Hors de chez vous, l’ordinateur doit être allumé et StarkLLM doit tourner. Le relais accepte par ordinateur jusqu’à 16 connexions de téléphone simultanées et 200 Mo par minute, et ferme une connexion après 6 minutes sans aucun trafic.',
    },
  },
  privacy: {
    h2: 'Une confidentialité que vous pouvez vérifier',
    lede: 'StarkLLM est conçu pour que vos documents n’aient jamais besoin du cloud. Ce qui passe en ligne, c’est vous qui le décidez, et vous pouvez le voir.',
    items: [
      { title: 'Les documents et le modèle restent sur votre ordinateur', text: 'Vos documents, vos discussions et l’index de recherche sont stockés sur votre propre disque, et les modèles de langage tournent sur votre propre CPU ou GPU grâce à Ollama. L’application du téléphone parle à votre ordinateur ; hors de chez vous, seulement si vous l’autorisez, directement ou via le relais StarkLLM, qui ne transmet que des données chiffrées et ne peut pas les lire.' },
      { title: 'Aucune télémétrie', text: 'L’application Windows n’a ni télémétrie ni SDK d’analyse. Ce site web n’utilise pas non plus d’outil d’analyse et ne dépose aucun cookie ; voir la politique de confidentialité.' },
      { title: 'Chaque connexion est listée', text: 'La recherche web, les tâches web, les fournisseurs de modèles cloud, les imports depuis le web (pages web, YouTube, GitHub), les cours du marché, le téléphone hors de chez vous (relais) et la vérification des mises à jour ne fonctionnent que si vous les activez ou les lancez. Paramètres › Confidentialité et réseau liste chaque connexion établie par StarkLLM ; les commandes que vous autorisez dans le Terminal et les serveurs d’outils que vous ajoutez s’exécutent comme vos propres programmes et ne figurent pas dans la liste. La discussion indique quand une question quitte votre ordinateur.' },
      { title: 'Le bouton « Entièrement hors ligne »', text: 'Un seul bouton met StarkLLM entièrement hors ligne : toute fonction en ligne est refusée et la liaison avec votre téléphone est fermée. Vos documents, la boîte de réception et les modèles locaux continuent de fonctionner.' },
    ],
  },
};

const it: Rel = {
  heroText: {
    h1: ['I Suoi documenti restano', 'sul Suo computer.', 'Il lavoro viene fatto.'],
    lede: 'StarkLLM è un assistente gratuito per le Sue lettere e i Suoi documenti: li legge sul Suo PC Windows, ne ricava scadenze e importi e risponde indicando la pagina da cui viene ogni risposta. Ora svolge anche attività per Lei, sui siti web e in una cartella di progetto, ed è fatto per chiedere prima dei passaggi importanti. I modelli di IA girano sul Suo computer tramite Ollama.',
  },
  hero: {
    news: 'Attività e altro: attività web, aiuto con il codice, il Suo telefono',
    chips: ['Funziona sul Suo PC Windows', 'Fatto per chiedere prima di agire', 'Nessuna telemetria', 'Gratuito · Apache 2.0'],
  },
  news: {
    tag: 'Attività e altro',
    h2: 'Ora StarkLLM svolge attività per Lei.',
    lede: 'Sui siti web, in una cartella di progetto e dal Suo telefono. Lei vede ogni passaggio, e StarkLLM è fatto per chiedere prima dei passaggi importanti. I Suoi documenti e il modello di IA restano sul Suo computer.',
    items: [
      { icon: 'web', title: 'Attività web in una propria finestra del browser', text: "StarkLLM apre una propria finestra del browser e lavora sui siti web, per esempio per trovare il volo più economico in un certo giorno. Lei vede ogni passaggio. È fatto per chiedere prima dei passaggi importanti; non è una garanzia, quindi segua l’attività e usi «Ferma». È fatto per lasciare a Lei accessi, pagamenti e verifiche «Non sono un robot». Un'attività può essere ripetuta ogni giorno o ogni settimana." },
      { icon: 'terminal', title: 'Aiuto con il codice in una cartella di progetto', text: 'Scelga una cartella con «Terminale»: StarkLLM legge e modifica i file lì dentro ed esegue comandi PowerShell. Ogni modifica viene mostrata prima, ogni comando che può cambiare qualcosa parte solo dopo il Suo sì, e «Annulla le modifiche ai file» rimette a posto i file.' },
      { icon: 'image', title: "Domande su un'immagine", text: "Incolli uno screenshot o scelga una foto, e risponde un modello per immagini sul Suo computer. L'immagine viene rimpicciolita, i suoi dati nascosti (luogo, fotocamera) vengono rimossi e non viene salvata." },
      { icon: 'audio', title: 'Le registrazioni diventano documenti', text: 'Riunioni, lezioni e memo vocali vengono trascritti sul Suo computer con i tempi, da Whisper large-v3-turbo (scaricato una volta, circa 1,6 GB). Poi Lei può fare domande su di essi come su qualsiasi documento.' },
      { icon: 'compare', title: 'Due modelli fianco a fianco', text: '«Confronta modelli» pone la stessa domanda a un secondo modello locale. Lei tiene la risposta migliore.' },
      { icon: 'export', title: 'Word e PDF, con le fonti', text: "Salvi un'intera chat o una singola risposta come documento Word o PDF, con le fonti su cui si basa." },
      { icon: 'plug', title: 'I Suoi server di strumenti (MCP)', text: 'In Impostazioni › Strumenti locali aggiunga server MCP che girano sul Suo computer. Ogni strumento resta spento finché Lei non lo attiva. Ogni chiamata attende il Suo sì nella chat, a meno che Lei non abbia consentito uno strumento di lettura senza chiedere finché StarkLLM non viene chiuso; gli strumenti che modificano, eseguono, inviano o eliminano qualcosa chiedono ogni volta.' },
      { icon: 'phone', title: 'Il Suo telefono Android', badge: 'Anteprima', text: "Abbini l'app StarkLLM per Android con un codice QR, poi faccia domande sui Suoi documenti, invii foto di lettere e veda le Sue scadenze. A casa tramite la rete di casa; fuori casa solo se Lei lo consente per quel telefono, direttamente o tramite il relay di StarkLLM. Sempre cifrato dal telefono al Suo computer. Per ogni telefono Lei sceglie: solo fare domande, anche inviare documenti o anche gestire questo computer." },
      { icon: 'search', title: 'Ricerca web con motori di riserva', text: 'Quando Lei attiva la ricerca web, la domanda va a DuckDuckGo. Solo se non risponde, StarkLLM interroga Startpage, poi Mojeek e, come ultima risorsa, la ricerca pubblica di Wikipedia: uno alla volta, mai più di uno insieme.' },
    ],
    note: 'Le attività web e il terminale funzionano meglio con un modello locale da 14B o più (per esempio qwen3:14b); i piccoli modelli da 7B si fermano in sicurezza, ma portano a termine poche attività.',
    more: 'Come funzionano le novità',
  },
  product: {
    tasks: {
      tag: 'Attività web · Terminale',
      h2: 'Attività che svolge per Lei',
      lede: 'Ora StarkLLM può agire, non solo rispondere. Mostra che cosa sta per fare ed è fatto per chiedere prima dei passaggi importanti.',
      web: {
        h3: 'Attività web',
        items: [
          { k: 'Una propria finestra del browser', v: "Avvii un'«Attività web» nella chat. StarkLLM apre una finestra del browser separata e Lei segue ogni passaggio. Con «Prendi il controllo» lavora personalmente nella finestra e poi la restituisce." },
          { k: 'Fatto per chiedere prima', v: 'StarkLLM è fatto per chiedere prima dei passaggi importanti. Non è una garanzia: segua l’attività e usi «Ferma». È anche fatto per chiedere prima di aprire siti delicati e per tenere chiusi i siti per adulti.' },
          { k: 'Alcuni passaggi spettano a Lei', v: 'StarkLLM è fatto per lasciare a Lei accessi, pagamenti e verifiche «Non sono un robot».' },
          { k: 'Di nuovo domani', v: "Salvi la pagina nell'area di lavoro, conservi l'attività per dopo o la ripeta ogni giorno o ogni settimana. Un'attività ripetuta si limita a guardare, e una notifica La avvisa quando la risposta è cambiata." },
        ],
      },
      terminal: {
        h3: 'Terminale: aiuto con il codice',
        items: [
          { k: 'Una cartella di progetto', v: 'Scelga una cartella con «Terminale». StarkLLM legge e modifica i file lì dentro ed esegue comandi PowerShell. Non esce mai da quella cartella e non legge mai chiavi né file .env.' },
          { k: 'Il Suo sì per ogni passaggio', v: 'Ogni modifica viene mostrata prima, e ogni comando che può cambiare qualcosa parte solo dopo il Suo sì. I comandi che modificano Windows o la sua sicurezza vengono rifiutati.' },
          { k: 'Annulla', v: "«Annulla le modifiche ai file» riporta i file com'erano." },
        ],
      },
      note: 'Le attività web e il terminale funzionano meglio con un modello locale da 14B o più (per esempio qwen3:14b); i piccoli modelli da 7B si fermano in sicurezza, ma portano a termine poche attività.',
    },
    more: { tag: 'Inoltre', h2: 'Più modi di lavorare con i Suoi file', icons: ['image', 'audio', 'compare', 'export', 'plug', 'search'] },
    phone: {
      tag: 'Android · anteprima',
      h2: 'Anche il Suo telefono partecipa',
      lede: "L'app StarkLLM per Android lavora insieme al Suo computer. I documenti e il modello di IA restano sul computer; il telefono fa domande, invia foto di lettere e mostra le Sue scadenze. L’app per iPhone arriverà presto, e l’app Android è un’anteprima. A casa si collega tramite la Sua rete di casa; fuori casa solo se Lei lo consente per quel telefono.",
      items: [
        { k: 'Abbinato con un codice QR', v: "Impostazioni › Telefono mostra un codice QR. Un telefono raggiunge il Suo computer solo dopo l'abbinamento, e resta abbinato finché Lei non lo rimuove, o finché il suo account non si disconnette o cambia la password. L'abbinamento avviene solo a casa, mai tramite il relay." },
        { k: 'A casa: diretto e cifrato', v: "A casa il telefono si collega attraverso la Sua rete di casa. La connessione è cifrata, e il telefono accetta solo il certificato del Suo computer, fissato all'abbinamento: nessun altro dispositivo nella rete Wi-Fi può spacciarsi per il Suo computer." },
        { k: 'Fuori casa: solo se Lei lo consente', v: 'Per ogni telefono, Impostazioni › Telefono › «Anche fuori casa (direttamente o tramite il relay)» gli permette di raggiungere il Suo computer da qualsiasi rete: prima si tenta una connessione diretta cifrata, e il relay di StarkLLM (relay.starkllm.com) è la soluzione di riserva. È spento per impostazione predefinita. Il telefono mostra allora «Connesso · fuori casa · diretto» o «Connesso · fuori casa · tramite il relay».' },
        { k: 'Che cosa vede il relay', v: 'La cifratura va dal telefono al Suo computer con lo stesso certificato usato a casa, quindi il relay inoltra solo byte cifrati: nessuna domanda, risposta, documento, token del dispositivo o account. Non salva e non registra alcun contenuto. Vede a quale computer è destinata una connessione, quando, quanti dati passano e gli indirizzi IP del telefono e del computer (usati solo contro gli abusi, non salvati), e conserva per ogni computer un identificativo casuale e un hash di un segreto.' },
        { k: 'Niente ricerca web, niente modelli cloud', v: 'A una domanda dal telefono risponde il Suo computer: niente ricerca web e niente modelli cloud, anche fuori casa. I livelli «Offline» e «Riservato» sul computer chiudono il collegamento e la connessione al relay.' },
        { k: 'Più account su un computer', v: "Ogni telefono appartiene all'account StarkLLM che ha mostrato il suo codice QR." },
      ],
      levelsH: 'Per ogni telefono, Lei sceglie che cosa può fare',
      levels: [
        { k: 'Solo fare domande', v: 'Legge aree di lavoro, chat, posta in arrivo e scadenze e fa domande. Non invia documenti e non cambia le scadenze.' },
        { k: 'Fare domande, inviare e riordinare', v: 'Invia anche foto e documenti, segna le scadenze come fatte e può eliminare chat.' },
        { k: 'Fare domande, inviare e gestire questo PC', v: 'Avvia anche un backup e può portare StarkLLM al livello «Offline». Il telefono chiede prima la Sua impronta.' },
      ],
      note: "L'app Android è un'anteprima. Fuori casa si tenta prima una connessione diretta cifrata e il relay è la soluzione di riserva; una connessione diretta dipende dalle reti e non è sempre possibile. Fuori casa il computer deve essere acceso e StarkLLM in esecuzione. Il relay consente per ogni computer fino a 16 connessioni di telefoni contemporanee e 200 MB al minuto, e chiude una connessione dopo 6 minuti senza alcun traffico.",
    },
  },
  privacy: {
    h2: 'Una privacy che può verificare',
    lede: 'StarkLLM è fatto in modo che i Suoi documenti non abbiano mai bisogno del cloud. Che cosa va online lo decide Lei, e può vederlo.',
    items: [
      { title: 'Documenti e modello restano sul Suo computer', text: "I Suoi documenti, le chat e l'indice di ricerca sono salvati sul Suo disco, e i modelli linguistici girano sulla Sua CPU o GPU tramite Ollama. L'app del telefono parla con il Suo computer; fuori casa, solo se Lei lo consente, direttamente o tramite il relay di StarkLLM, che inoltra solo dati cifrati e non può leggerli." },
      { title: 'Nessuna telemetria', text: "L'app per Windows non ha telemetria né SDK di analisi. Anche questo sito non usa strumenti di analisi e non imposta cookie; veda l'informativa sulla privacy." },
      { title: 'Ogni connessione in elenco', text: 'Ricerca web, attività web, fornitori di modelli cloud, importazioni dal web (pagine web, YouTube, GitHub), prezzi di mercato, telefono fuori casa (relay) e controllo degli aggiornamenti funzionano solo quando Lei li attiva o li avvia. Impostazioni › Privacy e rete elenca ogni connessione di StarkLLM; i comandi che Lei consente nel Terminale e i server di strumenti che aggiunge girano come Suoi programmi e non sono nell’elenco. La chat mostra quando una domanda lascia il Suo computer.' },
      { title: "L'interruttore «Completamente offline»", text: 'Un solo interruttore porta StarkLLM completamente offline: ogni funzione online viene rifiutata e il collegamento con il Suo telefono viene chiuso. I Suoi documenti, la posta in arrivo e i modelli locali continuano a funzionare.' },
    ],
  },
};

const tr: Rel = {
  heroText: {
    h1: ['Belgeleriniz', 'bilgisayarınızda kalır.', 'İş yine de yapılır.'],
    lede: 'StarkLLM, mektuplarınızı ve belgelerinizi Windows bilgisayarınızda okur, içlerindeki son tarihleri ve tutarları bulur ve her yanıtın hangi sayfadan geldiğini göstererek yanıtlar. Artık sizin için görevler de yapar: web sitelerinde ve bir proje klasöründe; önemli adımlardan önce size sormak için tasarlanmıştır. Yapay zekâ modelleri Ollama aracılığıyla bilgisayarınızda çalışır.',
  },
  hero: {
    news: 'Görevler ve daha fazlası: web görevleri, kod yardımı, telefonunuz',
    chips: ['Windows bilgisayarınızda çalışır', 'Harekete geçmeden önce sormak için tasarlandı', 'Telemetri yok', 'Ücretsiz · Apache 2.0'],
  },
  news: {
    tag: 'Görevler ve daha fazlası',
    h2: 'StarkLLM artık sizin için görevler yapıyor.',
    lede: 'Web sitelerinde, bir proje klasöründe ve telefonunuzdan. Her adımı görürsünüz; StarkLLM önemli adımlardan önce sormak için tasarlanmıştır. Belgeleriniz ve yapay zekâ modeli bilgisayarınızda kalır.',
    items: [
      { icon: 'web', title: 'Kendi tarayıcı penceresinde web görevleri', text: 'StarkLLM kendi tarayıcı penceresini açar ve web sitelerinde çalışır; örneğin belirli bir gündeki en ucuz uçuşu bulmak için. Her adımı görürsünüz. Önemli adımlardan önce sormak için tasarlanmıştır; bu bir garanti değildir, bu yüzden görevi izleyin ve “Durdur”u kullanın. Oturum açmayı, ödemeleri ve “Robot musunuz?” doğrulamalarını size bırakmak için tasarlanmıştır. Bir görev her gün veya her hafta tekrarlanabilir.' },
      { icon: 'terminal', title: 'Bir proje klasöründe kod yardımı', text: '“Terminal” ile bir klasör seçin: StarkLLM oradaki dosyaları okur ve değiştirir, PowerShell komutları çalıştırır. Her değişiklik önce gösterilir, bir şeyi değiştirebilecek her komut ancak onayınızdan sonra çalışır ve “Dosya değişikliklerini geri al” dosyaları eski hâline getirir.' },
      { icon: 'image', title: 'Bir görsel hakkında sorular', text: 'Bir ekran görüntüsü yapıştırın veya bir fotoğraf seçin; bilgisayarınızdaki bir görsel modeli yanıt verir. Görsel küçültülür, gizli verileri (konum, kamera) silinir ve kaydedilmez.' },
      { icon: 'audio', title: 'Kayıtlar belgeye dönüşür', text: 'Toplantılar, dersler ve sesli notlar, Whisper large-v3-turbo ile (bir kez indirilir, yaklaşık 1,6 GB) bilgisayarınızda zaman bilgileriyle yazıya dökülür. Ardından onlar hakkında da her belgede olduğu gibi soru sorarsınız.' },
      { icon: 'compare', title: 'Yan yana iki model', text: '“Modelleri karşılaştır” aynı soruyu ikinci bir yerel modele sorar. Daha iyi yanıtı siz seçersiniz.' },
      { icon: 'export', title: 'Kaynaklarıyla Word ve PDF', text: 'Bir sohbetin tamamını veya tek bir yanıtı, dayandığı kaynaklarla birlikte Word belgesi ya da PDF olarak kaydedin.' },
      { icon: 'plug', title: 'Kendi araç sunucularınız (MCP)', text: 'Ayarlar › Yerel Araçlar bölümünde bilgisayarınızda çalışan MCP sunucuları ekleyin. Her araç siz açana kadar kapalıdır. Her çağrı sohbette onayınızı bekler; StarkLLM kapatılana kadar bir okuma aracına sormadan izin verdiyseniz o araç beklemez. Bir şeyi değiştiren, çalıştıran, gönderen veya silen araçlar her seferinde sorar.' },
      { icon: 'phone', title: 'Android telefonunuz', badge: 'Önizleme', text: 'Android için StarkLLM uygulamasını QR koduyla eşleştirin; ardından belgeleriniz hakkında soru sorun, mektupların fotoğraflarını gönderin ve son tarihlerinizi görün. Evde ev ağınız üzerinden; evden uzakta yalnızca o telefon için izin verirseniz, doğrudan veya StarkLLM aktarıcısı üzerinden. Telefondan bilgisayarınıza kadar her zaman şifreli. Her telefon için siz seçersiniz: yalnızca soru sormak, belge de göndermek veya bu bilgisayarı da yönetmek.' },
      { icon: 'search', title: 'Yedek arama motorlu web araması', text: 'Web aramasını açtığınızda sorunuz DuckDuckGo’ya gider. Yalnızca oradan yanıt gelmezse StarkLLM önce Startpage’e, sonra Mojeek’e ve son çare olarak Wikipedia’nın herkese açık aramasına sorar: her seferinde yalnızca biri, asla aynı anda birkaçı değil.' },
    ],
    note: 'Web görevleri ve terminal, 14B veya daha büyük bir yerel modelle (örneğin qwen3:14b) en iyi sonucu verir; küçük 7B modeller güvenli şekilde durur ama az sayıda görevi tamamlar.',
    more: 'Yeni özellikler nasıl çalışır',
  },
  product: {
    tasks: {
      tag: 'Web görevleri · Terminal',
      h2: 'Sizin için yaptığı görevler',
      lede: 'StarkLLM artık yalnızca yanıt vermiyor, harekete de geçebiliyor. Ne yapmak üzere olduğunu gösterir ve önemli adımlardan önce sormak için tasarlanmıştır.',
      web: {
        h3: 'Web görevleri',
        items: [
          { k: 'Kendi tarayıcı penceresi', v: 'Sohbette bir “Web görevi” başlatın. StarkLLM ayrı bir tarayıcı penceresi açar ve her adımı izlersiniz. “Devral” ile pencerede kendiniz çalışır, sonra pencereyi geri verirsiniz.' },
          { k: 'Önce sormak için tasarlandı', v: 'StarkLLM önemli adımlardan önce sormak için tasarlanmıştır. Bu bir garanti değildir: görevi izleyin ve “Durdur”u kullanın. Ayrıca hassas siteleri açmadan önce sormak ve yetişkin sitelerini kapalı tutmak için tasarlanmıştır.' },
          { k: 'Bazı adımlar size bırakılır', v: 'StarkLLM, oturum açmayı, ödemeleri ve “Robot musunuz?” doğrulamalarını size bırakmak için tasarlanmıştır.' },
          { k: 'Yarın yeniden', v: 'Sayfayı çalışma alanına kaydedin, görevi sonraya saklayın veya her gün ya da her hafta tekrarlayın. Tekrarlanan bir görev yalnızca bakar; yanıt değiştiğinde bir bildirim size haber verir.' },
        ],
      },
      terminal: {
        h3: 'Terminal: kod yardımı',
        items: [
          { k: 'Tek bir proje klasörü', v: '“Terminal” ile bir klasör seçin. StarkLLM oradaki dosyaları okur ve değiştirir, PowerShell komutları çalıştırır. O klasörün dışına asla çıkmaz, anahtarları ve .env dosyalarını asla okumaz.' },
          { k: 'Her adım için onayınız', v: 'Her değişiklik önce gösterilir ve bir şeyi değiştirebilecek her komut ancak onayınızdan sonra çalışır. Windows’u veya güvenliğini değiştiren komutlar reddedilir.' },
          { k: 'Geri al', v: '“Dosya değişikliklerini geri al” dosyaları eski hâline getirir.' },
        ],
      },
      note: 'Web görevleri ve terminal, 14B veya daha büyük bir yerel modelle (örneğin qwen3:14b) en iyi sonucu verir; küçük 7B modeller güvenli şekilde durur ama az sayıda görevi tamamlar.',
    },
    more: { tag: 'Ayrıca', h2: 'Dosyalarınızla çalışmanın daha fazla yolu', icons: ['image', 'audio', 'compare', 'export', 'plug', 'search'] },
    phone: {
      tag: 'Android · önizleme',
      h2: 'Telefonunuz da işin içinde',
      lede: 'Android için StarkLLM uygulaması bilgisayarınızla birlikte çalışır. Belgeler ve yapay zekâ modeli bilgisayarda kalır; telefon soru sorar, mektup fotoğrafları gönderir ve son tarihlerinizi gösterir. iPhone uygulaması yakında geliyor; Android uygulaması bir önizlemedir. Evde ev ağınız üzerinden bağlanır; evden uzakta yalnızca o telefon için izin verirseniz.',
      items: [
        { k: 'QR koduyla eşleştirme', v: 'Ayarlar › Telefon bir QR kodu gösterir. Bir telefon bilgisayarınıza ancak eşleştirildikten sonra ulaşır ve siz onu kaldırana kadar ya da hesabın oturumu kapatılana veya parolası değiştirilene kadar eşleşmiş kalır. Eşleştirme yalnızca evde yapılır, asla aktarıcı üzerinden değil.' },
        { k: 'Evde: doğrudan ve şifreli', v: 'Evde telefon ev ağınız üzerinden bağlanır. Bağlantı şifrelidir ve telefon yalnızca bilgisayarınızın eşleştirme sırasında sabitlenen kendi sertifikasını kabul eder; böylece Wi-Fi’daki başka hiçbir cihaz kendini bilgisayarınız gibi gösteremez.' },
        { k: 'Evden uzakta: yalnızca izin verirseniz', v: 'Her telefon için Ayarlar › Telefon › “Evden uzaktayken de (doğrudan veya aktarıcı üzerinden)” seçeneği, telefonun bilgisayarınıza her ağdan ulaşmasını sağlar: önce şifreli doğrudan bir bağlantı denenir, StarkLLM aktarıcısı (relay.starkllm.com) yedek yoldur. Varsayılan olarak kapalıdır. Telefon o zaman “Bağlı · evden uzakta · doğrudan” veya “Bağlı · evden uzakta · aktarıcı üzerinden” gösterir.' },
        { k: 'Aktarıcının gördükleri', v: 'Şifreleme, evdekiyle aynı sertifikayla telefondan bilgisayarınıza kadar uzanır; bu yüzden aktarıcı yalnızca şifreli baytları iletir: soru, yanıt, belge, cihaz belirteci veya hesap yok. Hiçbir içeriği saklamaz ve kaydetmez. Bir bağlantının hangi bilgisayar için olduğunu, ne zaman ve ne kadar veri aktığını ve telefonla bilgisayarın IP adreslerini (yalnızca kötüye kullanıma karşı kullanılır, saklanmaz) görür; her bilgisayar için rastgele bir kimlik ve bir sırrın özetini (hash) saklar.' },
        { k: 'Web araması yok, bulut modelleri yok', v: 'Telefondan gelen bir soru bilgisayarınızda yanıtlanır: evden uzaktayken de web araması yok, bulut modelleri yok. Bilgisayardaki “Çevrimdışı” ve “Gizli” düzeyleri telefon bağlantısını ve aktarıcıyla bağlantıyı kapatır.' },
        { k: 'Bir bilgisayarda birden fazla hesap', v: 'Her telefon, QR kodunu gösteren StarkLLM hesabına aittir.' },
      ],
      levelsH: 'Her telefonun neler yapabileceğini siz seçersiniz',
      levels: [
        { k: 'Yalnızca soru sormak', v: 'Çalışma alanlarını, sohbetleri, gelen kutusunu ve son tarihleri okur, soru sorar. Belge göndermez ve son tarihleri değiştirmez.' },
        { k: 'Soru sormak, göndermek ve düzenlemek', v: 'Ayrıca fotoğraf ve belge gönderir, son tarihleri tamamlandı olarak işaretler ve sohbetleri silebilir.' },
        { k: 'Soru sormak, göndermek ve bu bilgisayarı yönetmek', v: 'Ayrıca bir yedekleme başlatır ve StarkLLM’i “Çevrimdışı” düzeyine geçirebilir. Telefon önce parmak izinizi ister.' },
      ],
      note: 'Android uygulaması bir önizlemedir. Evden uzakta önce şifreli doğrudan bir bağlantı denenir, aktarıcı yedek yoldur; doğrudan bağlantı ağlara bağlıdır ve her zaman mümkün değildir. Evden uzakta bilgisayarın açık olması ve StarkLLM’in çalışması gerekir. Aktarıcı her bilgisayar için aynı anda en fazla 16 telefon bağlantısına ve dakikada 200 MB’a izin verir ve hiç trafik olmayan bir bağlantıyı 6 dakika sonra kapatır.',
    },
  },
  privacy: {
    h2: 'Kontrol edebileceğiniz gizlilik',
    lede: 'StarkLLM, belgelerinizin hiçbir zaman buluta ihtiyaç duymaması için tasarlandı. Neyin çevrimiçi olacağına siz karar verirsiniz ve bunu görebilirsiniz.',
    items: [
      { title: 'Belgeler ve model bilgisayarınızda kalır', text: 'Belgeleriniz, sohbetleriniz ve arama dizini kendi diskinizde saklanır; dil modelleri Ollama aracılığıyla kendi CPU veya GPU’nuzda çalışır. Telefon uygulaması bilgisayarınızla konuşur; evden uzakta yalnızca izin verirseniz, doğrudan veya yalnızca şifreli verileri ileten ve bunları okuyamayan StarkLLM aktarıcısı üzerinden.' },
      { title: 'Telemetri yok', text: 'Windows uygulaması telemetri göndermez ve analiz SDK’sı içermez. Bu web sitesi de analiz aracı kullanmaz ve çerez yerleştirmez; gizlilik politikasına bakın.' },
      { title: 'Her bağlantı listelenir', text: 'Web araması, web görevleri, bulut model sağlayıcıları, web’den içe aktarma (web sayfaları, YouTube, GitHub), piyasa fiyatları, evden uzaktaki telefon (aktarıcı) ve güncelleme denetimi yalnızca siz açtığınızda veya başlattığınızda çalışır. Ayarlar › Gizlilik ve ağ, StarkLLM’in kurduğu her bağlantıyı listeler; Terminal’de izin verdiğiniz komutlar ve eklediğiniz araç sunucuları sizin kendi programlarınız olarak çalışır ve listede yer almaz. Sohbet de bir soru bilgisayarınızdan çıktığında bunu gösterir.' },
      { title: '“Tamamen çevrimdışı” anahtarı', text: 'Tek bir anahtar StarkLLM’i tamamen çevrimdışı yapar: her çevrimiçi özellik reddedilir ve telefonunuzla bağlantı kapatılır. Belgeleriniz, gelen kutusu ve yerel modeller çalışmaya devam eder.' },
    ],
  },
};

// Languages added later keep their section in src/i18n/langs/<lang>/release250.ts (default export, type Rel; zh and ja
// carry only the part that is still shown, product.phone, on the phone page).
const more = Object.fromEntries(Object.entries(import.meta.glob('./langs/*/release250.ts', { eager: true, import: 'default' })).map(([p, v]) => [p.split('/').slice(-2)[0], v as Rel]));
export const rel250: Partial<Record<Lang, Rel>> = { en, de, es, fr, it, tr, ...more };
