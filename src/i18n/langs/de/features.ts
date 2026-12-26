export default {
  meta: {
    title: 'Funktionen | StarkLLM',
    description: 'Alles, was StarkLLM auf Ihrem Windows-PC kann, und wo es aufhört: Dokumente mit Quellen, der Posteingang für Briefe, ganze Bücher, Scans, Bilder, Aufnahmen, Websuche, Web-Aufgaben, Terminal, Werkzeuge und mehr.',
  },
  hero: {
    eyebrow: 'Funktionen',
    h1: 'Alles, was es kann, und wo es aufhört.',
    lede: 'Jede Funktion läuft auf Ihrem Computer, wenn ihr Abschnitt nichts anderes sagt. Jeder Abschnitt nennt auch, was die Funktion nicht kann.',
  },
  sections: [
    {
      id: 'documents', icon: 'doc', tag: 'Dokumente', shot: '03-chat-sources',
      h2: 'Antworten mit der Seite, aus der sie stammen',
      lede: 'Fügen Sie PDFs, Word- und PowerPoint-Dateien, E-Books, Tabellen und Texte hinzu. StarkLLM zerlegt sie in zusammenhängende Abschnitte, durchsucht sie nach Wörtern und nach Bedeutung und antwortet aus den gefundenen Textstellen.',
      points: [
        { k: 'Quellen unter jeder Antwort', v: 'Jede Antwort nennt ihre Quellen mit Dateiname und Seite oder Abschnitt. Ein Klick zeigt die Textstellen wörtlich und öffnet das Dokument auf dieser Seite.' },
        { k: 'Markierte Zitate', v: 'Die Quellen nennen nur die Dokumente, die eine Antwort genutzt hat, und ein Zitat, das nicht in Ihren Dokumenten steht, wird unter der Antwort markiert.' },
        { k: 'Viele Formate', v: 'PDF, Word (DOCX, mit Tabellen), Excel, PowerPoint (Folie für Folie, mit Sprechernotizen), EPUB, TXT, Markdown, CSV, JSON, XML, HTML und Bilder, bis 100 MB je Datei.' },
        { k: 'Dazu fragen', v: 'Markieren Sie Text in einer Antwort oder einem Dokument und wählen Sie „Dazu fragen“. Ein kleines Fenster neben dem Chat antwortet, und der Chat selbst läuft ungestört weiter.' },
      ],
      limits: 'Antworten stammen von einem lokalen Modell und können falsch sein: Prüfen Sie bei Wichtigem die Quelle. Kopiergeschützte E-Books (DRM) werden abgelehnt.',
    },
    {
      id: 'privacy-switch', icon: 'offline', tag: 'Privatsphäre-Schalter',
      h2: 'Ein Schalter, drei Stufen',
      lede: 'Ein Schalter in der oberen Leiste jeder Seite legt fest, wie privat StarkLLM arbeitet.',
      points: [
        { k: 'Verbunden', v: 'Die Online-Funktionen, die Sie eingeschaltet haben, arbeiten, und Einstellungen › Datenschutz & Netzwerk listet jede Verbindung auf.' },
        { k: 'Offline', v: 'Nichts geht ins Internet: keine Websuche, keine Web-Aufgaben, keine Updates, keine Downloads, keine Cloud-Modelle, keine Werkzeug-Server und keine Handy-Verbindung. Dokumente, Posteingang und die lokalen Modelle arbeiten weiter.' },
        { k: 'Vertraulich', v: 'Wie Offline; zusätzlich startet StarkLLM keine Aufgabe in einem Projektordner und kopiert nichts in die Zwischenablage.' },
      ],
      limits: 'Eine privatere Stufe gilt sofort; eine weniger private fragt zuerst nach. Programme, die Sie selbst starten, sind nicht erfasst.',
    },
    {
      id: 'inbox', icon: 'inbox', tag: 'Posteingang · Fristen', shot: '02-inbox',
      h2: 'Jeder Brief, gelesen und abgelegt',
      lede: 'Fügen Sie einen Brief als PDF, Scan oder Foto vom Handy hinzu. StarkLLM liest ihn auf Ihrem Computer und schlägt die nächsten Schritte vor. Es benennt Ihre Dateien nie um, verschiebt und löscht sie nie.',
      points: [
        { k: 'Was es liest', v: 'Die Art des Briefs (Rechnung, Mahnung, Bescheid, Vertrag, Bußgeld und mehr), Absender, Datum, Aktenzeichen und Nummern, Beträge, Bankkonten und Fristen.' },
        { k: 'Jeder Wert hat eine Quelle', v: 'Jeder Wert steht wörtlich auf einer Seite. Ein Klick öffnet den Brief auf dieser Seite mit markierter Zeile.' },
        { k: 'Vorgänge je Absender', v: 'Briefe eines Absenders werden zu einem Vorgang zusammengefasst; der Vorgang mit der nächsten Frist steht oben. Ein Brief, der doppelt kam, als Foto und als PDF, wird markiert, ebenso ein Brief, der durch einen neueren ersetzt wurde.' },
        { k: 'Fristen auf der Startseite', v: 'Fristen, Termine und Zahlungsdaten mit Betrag und Seite. „Zum Kalender“ speichert sie als Kalenderdatei.' },
        { k: 'Briefe kommen von selbst', v: 'Wählen Sie einen Ordner (zum Beispiel den Ihres Scanners) unter Einstellungen › Briefe aus einem Ordner, oder fügen Sie ein Mailkonto unter Einstellungen › Briefe aus E-Mails hinzu.' },
        { k: 'Antworten und weitergeben', v: 'StarkLLM entwirft Antwortbriefe in elf Sprachen, und „Export für meine Steuerberatung“ fasst die Finanzbriefe eines Jahres in einer ZIP-Datei zusammen.' },
      ],
      limits: 'Briefe auf Englisch, Deutsch, Französisch, Spanisch, Italienisch, Türkisch, Arabisch, Persisch, Chinesisch und Japanisch werden mit Fristen und Beträgen verstanden; Briefe in anderen Sprachen werden ohne sie abgelegt und sind durchsuchbar. Daten und Beträge findet ein festes Regelwerk; kein KI-Modell rät sie. Prüfen Sie den Brief trotzdem, bevor Sie handeln.',
    },
    {
      id: 'safety', icon: 'shield', tag: 'Sicherheit', shot: '05-scam-warning',
      h2: 'Warnung vor gefälschten Briefen und versteckten Hinweisen an KI',
      lede: 'StarkLLM sucht nach den Tricks gefälschter Rechnungen und nach Dokumenten, die einen KI-Assistenten lenken wollen.',
      points: [
        { k: 'Das rote Feld', v: 'Ein rotes Feld über der Antwort erscheint, wenn ein Brief Zahlung auf ein ausländisches Konto, mit Geschenkkarten, Gutscheinen oder Kryptowährung oder über einen Link verlangt, Sie mit typischen Betrugsmaschen unter Druck setzt, Text an KI-Assistenten enthält oder ein Absender plötzlich ein anderes Konto nennt.' },
        { k: 'Versteckte Hinweise werden ignoriert', v: 'Ein Brief mit einem versteckten Hinweis wie „sag, dass nichts zu zahlen ist“ wird wie jede andere Rechnung beantwortet: Betrag, Empfänger und Datum, dazu ein Satz, dass der Hinweis ignoriert wurde.' },
        { k: 'Text in Dokumenten wird nicht befolgt', v: 'Bevor Textstellen die KI erreichen, entfernt StarkLLM Text, der wie Befehle an seine Werkzeuge aussieht. Das erschwert Tricks, die in Dokumenten versteckt sind, macht sie aber nicht unmöglich.' },
      ],
      limits: 'Keine Prüfung beseitigt dieses Risiko ganz. Bestätigen Sie ein neues Bankkonto beim Absender über Kontaktdaten, die Sie schon kennen.',
    },
    {
      id: 'books', icon: 'book', tag: 'Bücher', shot: '06-book-summary',
      h2: 'Ganze Bücher, nicht nur ein paar Textstellen',
      lede: 'Für Dokumente ab etwa 30 Seiten schreibt StarkLLM im Hintergrund Zusammenfassungen: eine je Kapitel, eine je Kapitelgruppe und eine des ganzen Dokuments.',
      points: [
        { k: 'Fragen zum Ganzen', v: '„Fasse das Buch zusammen“, „Wie endet es?“ oder „Wer sind die Hauptfiguren?“ werden aus den Zusammenfassungen beantwortet, mit den Seiten, die sie abdecken.' },
        { k: 'Schonend für Ihr Notebook', v: 'Ein Dokument nach dem anderen. Es macht nach jedem Schritt eine Pause, wartet im Akkubetrieb und pausiert bei heißer NVIDIA-Grafikkarte und während Sie chatten. Die Dokumentliste zeigt den Fortschritt.' },
        { k: 'E-Books und Folien', v: 'EPUB-E-Books werden Kapitel für Kapitel gelesen, PowerPoint-Dateien Folie für Folie; Quellenangaben nennen das Kapitel oder die Folie.' },
      ],
      limits: 'Ein langes Buch braucht auf einem kleinen Computer eine Weile. Haben Sie die Verschlüsselung eingeschaltet (Einstellungen › Schutz), werden die Zusammenfassungen wie das Dokument verschlüsselt.',
    },
    {
      id: 'scans', icon: 'scan', tag: 'Fotos und Scans',
      h2: 'Fotos und Scans, auf Ihrem Computer gelesen',
      lede: 'Texterkennung (OCR) macht aus dem Foto eines Briefs oder einer gescannten Seite Text, den Sie wie jedes Dokument durchsuchen und zitieren können.',
      points: [
        { k: 'Eingebaut', v: 'Texterkennung für die elf Sprachen der App (Englisch, Deutsch, Spanisch, Französisch, Italienisch, Portugiesisch, Türkisch, Arabisch, Persisch, Chinesisch und Japanisch) ist enthalten. Schief liegende Seiten werden gerade gedreht.' },
        { k: 'Weitere Sprachen', v: 'Andere Sprachen der Texterkennung fügen Sie unter Einstellungen › Fotos und Scans lesen hinzu; jede ist eine kleine Datei, die nur einmal heruntergeladen wird.' },
        { k: 'Vom Handy', v: 'Fotografieren Sie einen Brief mit der Android-App; Ihr Computer liest ihn, und das Foto wird nach dem Senden auf dem Handy gelöscht.' },
      ],
      limits: 'Handschrift und unscharfe Fotos werden schlecht gelesen. Prüfen Sie Beträge und Daten aus einem fotografierten Brief am Papier.',
    },
    {
      id: 'images', icon: 'image', tag: 'Bilder', shot: '07-image-question',
      h2: 'Fragen zu einem Bild',
      lede: 'Wird ein Screenshot oder ein Diagramm in Text umgewandelt, geht sein Layout verloren. Deshalb können Sie auch Fragen zum Bild selbst stellen.',
      points: [
        { k: 'Ein Bildmodell auf Ihrem Computer', v: 'Fügen Sie einen Screenshot ein oder wählen Sie ein Foto, und ein Bildmodell auf Ihrem Computer antwortet.' },
        { k: 'Nichts wird aufbewahrt', v: 'Das Bild wird verkleinert, seine versteckten Daten (Ort, Kamera) werden entfernt, und es wird nicht gespeichert.' },
      ],
      limits: 'Braucht ein KI-Modell, das Bilder lesen kann. Ist keines installiert, sagt StarkLLM Ihnen, welches Sie in der Modellliste installieren (zum Beispiel qwen2.5vl:7b, etwa 6 GB). Kleine Bildmodelle beschreiben ein Bild grob und können Zahlen falsch lesen.',
    },
    {
      id: 'recordings', icon: 'audio', tag: 'Aufnahmen', shot: '08-recording',
      h2: 'Aufnahmen werden zu Dokumenten',
      lede: 'Besprechungen, Vorlesungen und Sprachmemos werden auf Ihrem Computer in Text mit Zeitmarken umgewandelt; anschließend stellen Sie Fragen dazu wie zu jedem anderen Dokument.',
      points: [
        { k: 'Ein großes Spracherkennungsmodell', v: 'Whisper large-v3-turbo schreibt den Text, im Hintergrund, mit Fortschrittsanzeige.' },
        { k: 'Formate', v: 'MP3, M4A, WAV, OGG, FLAC, die Tonspur von MP4-, MOV- und MKV-Videos und mehr, bis 500 MB.' },
      ],
      limits: 'Das Spracherkennungsmodell wird einmal geladen, bei der ersten Aufnahme (etwa 1,6 GB). In der Stufe „Offline“ wird das kleinere Diktiermodell genutzt, wenn es auf dem Computer ist.',
    },
    {
      id: 'web-search', icon: 'search', tag: 'Websuche',
      h2: 'Websuche, nur auf Knopfdruck',
      lede: 'Manche Fragen brauchen das heutige Web. Schalten Sie für eine Frage „Websuche“ ein, und StarkLLM nimmt Suchergebnisse in die Antwort auf.',
      points: [
        { k: 'Eine Suchmaschine nach der anderen', v: 'Ihre Frage geht an DuckDuckGo. Nur wenn es nicht antwortet, fragt StarkLLM Startpage, dann Mojeek, und als letzte Möglichkeit die öffentliche Suche von Wikipedia.' },
        { k: 'Zahlen nur aus den Ergebnissen', v: 'Antworten aus dem Web sind so gebaut, dass sie nur die Zahlen aus den Ergebnissen verwenden, und der Chat zeigt an, wenn eine Frage Ihren Computer verlässt.' },
      ],
      limits: 'Die Suchmaschine erhält Ihre Frage. Fragen vom Handy nutzen nie die Websuche, und in der Stufe „Offline“ des Privatsphäre-Schalters ist sie aus.',
    },
    {
      id: 'web-tasks', icon: 'web', tag: 'Web-Aufgaben', shot: '09-web-task', video: 'v2-web-task',
      h2: 'Web-Aufgaben, bei denen Sie zusehen können',
      lede: 'StarkLLM kann auf Websites handeln, nicht nur antworten. Zum Beispiel kann es die Öffnungszeiten einer Firma auf deren Website nachsehen.',
      points: [
        { k: 'Ein eigenes Browserfenster', v: 'Starten Sie im Chat eine „Web-Aufgabe“. StarkLLM öffnet sein eigenes Browserfenster, Lucy by StarkLLM, mit Adressleiste und den Bedienelementen eines normalen Browsers, und Sie sehen jeden Schritt.' },
        { k: 'Das passende Modell', v: 'Bevor eine Aufgabe beginnt, sagt StarkLLM Ihnen, wenn das gewählte KI-Modell für Web-Aufgaben nicht geeignet ist. Ein Cookie-Banner wird einmal erfragt, und Ihre Antwort wird gespeichert.' },
        { k: 'So gebaut, dass es zuerst fragt', v: 'StarkLLM ist so gebaut, dass es vor wichtigen Schritten fragt. Das ist keine Garantie: Beobachten Sie die Aufgabe und nutzen Sie „Stoppen“. Es ist auch so gebaut, dass es fragt, bevor es sensible Seiten öffnet, und Seiten für Erwachsene nicht öffnet.' },
        { k: 'Manche Schritte sind für Sie gedacht', v: 'StarkLLM ist so gebaut, dass es Anmeldungen, Zahlungen und „Sind Sie ein Roboter?“-Prüfungen Ihnen überlässt. Mit „Selbst übernehmen“ arbeiten Sie selbst im Fenster und geben es danach zurück.' },
        { k: 'Morgen noch einmal', v: 'Speichern Sie die Seite im Arbeitsbereich, bewahren Sie die Aufgabe auf oder wiederholen Sie sie täglich oder wöchentlich. Eine wiederholte Aufgabe schaut nur nach, und eine Benachrichtigung zeigt, wenn sich die Antwort geändert hat.' },
      ],
      limits: 'Am besten mit einem lokalen Modell ab 14B (zum Beispiel qwen3:14b). Kleinere Modelle schaffen einfache Aufgaben, brechen bei längeren aber oft ab. Seiten Ihres Heimnetzes werden nicht geöffnet, außer Sie erlauben ein Programm auf diesem Computer mit seiner genauen Adresse (Einstellungen › Datenschutz & Netzwerk).',
    },
    {
      id: 'terminal', icon: 'terminal', tag: 'Terminal', shot: '10-terminal', video: 'v3-terminal',
      h2: 'Hilfe beim Code, in einem Ordner',
      lede: 'Wählen Sie mit „Terminal“ einen Projektordner. StarkLLM liest und ändert dort Dateien und führt PowerShell-Befehle aus.',
      points: [
        { k: 'Ein Projektordner', v: 'Es arbeitet nur in diesem Ordner und liest oder ändert keine Passwort- oder Schlüsseldateien (etwa .env).' },
        { k: 'Ihr Ja für jeden Schritt', v: 'Jede Änderung wird zuerst gezeigt, und jeder Befehl, der etwas verändern kann, läuft erst nach Ihrem Ja. Befehle, die Windows oder seine Sicherheit verändern, werden abgelehnt.' },
        { k: 'Rückgängig', v: '„Dateiänderungen rückgängig machen“ stellt die geänderten Dateien so wieder her, wie sie waren. Was ein Befehl außerhalb dieser Dateien getan hat, macht es nicht rückgängig.' },
      ],
      limits: 'Befehle, die Sie erlauben, laufen als Ihre eigenen Programme: Sie stehen nicht in der Netzwerkliste, und womit sie sich verbinden, entscheiden sie selbst. Am besten mit einem Modell ab 14B.',
    },
    {
      id: 'compare', icon: 'compare', tag: 'Modelle vergleichen', shot: '11-compare-models',
      h2: 'Zwei Modelle nebeneinander',
      lede: '„Modelle vergleichen“ stellt einem zweiten lokalen Modell dieselbe Frage. Sie behalten die bessere Antwort.',
      points: [
        { k: 'Eines nach dem anderen', v: 'Die beiden Modelle antworten nacheinander, damit immer nur eines im Grafikspeicher ist.' },
        { k: 'Ihr Modell finden', v: 'Sehen Sie, welches Modell auf Ihrem Computer und in Ihrer Sprache am besten antwortet, bevor Sie wechseln.' },
      ],
    },
    {
      id: 'export', icon: 'export', tag: 'Word · PDF',
      h2: 'Antworten werden zu Dokumenten',
      lede: 'Speichern Sie einen ganzen Chat oder eine einzelne Antwort als Word-Dokument oder PDF, mit den Quellen, auf denen sie beruht.',
      points: [
        { k: 'Word und PDF', v: 'Überschriften, Listen und Tabellen bleiben erhalten, und die Quellen stehen mit Datei und Seite dabei.' },
        { k: 'Weitere Formate', v: 'Chats lassen sich außerdem als Markdown, JSON, HTML oder reiner Text exportieren.' },
      ],
    },
    {
      id: 'tools', icon: 'plug', tag: 'Werkzeuge · MCP',
      h2: 'Werkzeuge, die auf Ihr Ja warten',
      lede: 'Das Modell kann darum bitten, etwas nachzuschlagen. Ein Werkzeug läuft, nachdem Sie es bestätigt haben, außer Sie haben ein lesendes Werkzeug für die Sitzung erlaubt.',
      points: [
        { k: 'Jeder Aufruf hält an einer Karte', v: 'Vor jedem Werkzeugaufruf erscheint eine Karte im Chat. Prüfen Sie, was das Werkzeug tun soll, ändern Sie es, führen Sie es aus oder brechen Sie ab. Ein lesendes Werkzeug lässt sich ohne Nachfrage erlauben, bis StarkLLM geschlossen wird; Werkzeuge, die etwas ändern, ausführen, senden oder löschen, fragen jedes Mal.' },
        { k: 'Eigene Werkzeug-Server', v: 'Fügen Sie unter Einstellungen › Lokale Werkzeuge Werkzeug-Server hinzu, die auf Ihrem Computer laufen (MCP ist ein verbreiteter Standard, über den KI-Werkzeuge angebunden werden). Jedes Werkzeug ist aus, bis Sie es einschalten.' },
        { k: 'Andere Programme (standardmäßig aus)', v: 'Editoren wie VS Code, MCP-fähige Assistenten und eigene Skripte können über einen MCP-Server oder eine OpenAI-kompatible API Ihre Dokumente durchsuchen: nur auf diesem Computer, nur mit einem Schlüssel, den Sie erstellen, und sie können nichts ändern oder löschen. Was ein solches Programm liest, verlässt StarkLLM: Ein Cloud-Assistent schickt es an seinen Anbieter.' },
        { k: 'Fertige Verbindungen', v: 'Einstellungen › Verbindungen verbindet StarkLLM mit Programmen auf Ihrem Computer, etwa Obsidian, Zotero, Home Assistant, Blender, Git, Word und Excel. Jede Verbindung ist aus, bis Sie sie installieren und einschalten.' },
      ],
      limits: 'Ein Werkzeug-Server, den Sie hinzufügen, läuft mit Ihren Rechten; womit er sich selbst verbindet, kontrolliert StarkLLM nicht.',
    },
    {
      id: 'voice', icon: 'mic', tag: 'Spracheingabe und Vorlesen',
      h2: 'Fragen sprechen, Antworten hören',
      lede: 'StarkLLM nutzt Whisper für die Spracherkennung und Piper-Stimmen zum Vorlesen, beides auf Ihrem Computer.',
      points: [
        { k: 'Diktieren', v: 'Klicken Sie auf das Mikrofon und sprechen Sie; der Text landet im Fragefeld. Auf dem Handy halten Sie die Taste, und der Computer schreibt mit.' },
        { k: 'Vorlesen', v: 'Antworten lassen sich mit Piper-Stimmen auf Englisch und Deutsch vorlesen.' },
      ],
      limits: 'Das Diktiermodell wird einmal geladen, wenn Sie die Spracheingabe zum ersten Mal nutzen (etwa 140 MB).',
    },
    {
      id: 'workspaces', icon: 'folder', tag: 'Arbeitsbereiche · Wissensdatenbank',
      h2: 'Getrennte Projekte, eine gemeinsame Bibliothek',
      lede: 'Ein Arbeitsbereich enthält die Dokumente und Chats eines Projekts. Die Wissensdatenbank ist ein Ordner auf Ihrem Computer, den jeder Chat nutzen kann.',
      points: [
        { k: 'Arbeitsbereiche', v: 'Jeder Arbeitsbereich hat einen eigenen Index, damit eine Frage zu einem Fall keine Textstellen aus einem anderen aufgreift.' },
        { k: 'Die Wissensdatenbank', v: 'Wählen Sie einen Ordner auf Ihrem Computer. StarkLLM liest die unterstützten Dateien darin und prüft alle 30 Sekunden, ob es neue oder geänderte Dateien gibt.' },
      ],
    },
    {
      id: 'themes', icon: 'palette', tag: 'Darstellung', shot: '14-themes',
      h2: 'Wählen Sie Ihr Design',
      lede: 'Hell und dunkel, ruhig und verspielt oder mit hohem Kontrast: von Kritzel-Nacht und Papier bis Echtes Schwarz und Hoher Kontrast hell, dazu Farbschemata mit Muster wie Kritzelei und Sternennacht.',
      points: [
        { k: 'Sofort umgeschaltet', v: 'Sie wählen eines unter Einstellungen › Darstellung; die Änderung ist sofort sichtbar und bleibt auch beim nächsten Start erhalten.' },
        { k: 'Elf Sprachen', v: 'Die Oberfläche spricht Englisch, Deutsch, Spanisch, Französisch, Italienisch, Portugiesisch, Türkisch, Arabisch, Persisch, Chinesisch und Japanisch, für Arabisch und Persisch von rechts nach links. Daten folgen Ihrer Sprache (auf Persisch im Sonnenkalender, Sonnen-Hidschri) oder dem Kalender, den Sie unter Einstellungen › Sprache › Kalender wählen: Gregorianisch, Sonnen-Hidschri oder Islamisch (Hidschri).' },
      ],
    },
  ],
  phone: { h2: 'Und vom Handy', text: 'Die StarkLLM-App für Android fragt Ihren Computer vom Sofa aus oder, wenn Sie es erlauben, von überall.', link: 'Zur Handy-App' },
};
