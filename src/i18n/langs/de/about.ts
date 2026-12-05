export default {
  meta: {
    title: 'Über StarkLLM | StarkLLM',
    description: 'Wer StarkLLM macht, warum es das gibt, unter welcher Lizenz es steht und was als Nächstes kommt.',
  },
  hero: {
    eyebrow: 'Über StarkLLM',
    h1: 'Gemacht für Dokumente, die zu Hause bleiben sollen.',
    lede: 'StarkLLM ist ein kostenloses, quelloffenes Projekt von Christian Stark aus Aachen.',
  },
  what: {
    h2: 'Was StarkLLM ist',
    p: [
      'StarkLLM ist ein privater, Local-first-KI-Assistent für Windows. Er liest Ihre Briefe und Dokumente auf Ihrem eigenen PC, antwortet mit der Seite, auf der die Antwort steht, und erledigt Aufgaben für Sie auf Websites und in einem Projektordner, und ist so gebaut, dass er vor wichtigen Schritten fragt.',
      'Alle Kernabläufe laufen auf Ihrem Rechner: die Dokumente, der Suchindex und die KI-Modelle. Nichts verlässt Ihren PC, solange Sie keine optionale Online-Funktion einschalten, und Einstellungen › Datenschutz & Netzwerk listet jede Verbindung auf.',
    ],
  },
  why: {
    h2: 'Warum es StarkLLM gibt',
    p: [
      'Die meisten KI-Assistenten verlangen, dass Sie hochladen, wozu Sie fragen. Bei einem Steuerbescheid, einem Arztbrief oder einem Vertrag ist das viel verlangt. StarkLLM zeigt, dass nützliche Antworten mit Quellen möglich sind, während die Dokumente den Schreibtisch nie verlassen.',
      'Es ist für Menschen gebaut, die ihre Dokumente nicht hochladen können oder wollen: Haushalte mit Papierkram, Selbstständige, Studierende, Forschende und kleine Büros.',
    ],
  },
  who: {
    h2: 'Wer es macht',
    p: 'StarkLLM wird von Christian Stark entworfen und entwickelt.',
    lines: ['Christian Stark', 'Maxstr. 14, 52070 Aachen, Deutschland', 'E-Mail: info@starkllm.com'],
    contact: 'Kontakt',
  },
  open: {
    h2: 'Open Source',
    p: [
      'StarkLLM ist Open Source unter der Apache-2.0-Lizenz: kostenlos für private, wissenschaftliche und gewerbliche Nutzung. Quellcode, Versionshinweise und die Datenschutz-Dokumente liegen auf GitHub.',
      'Einen Fehler gefunden oder eine Idee? Eröffnen Sie ein Issue auf GitHub oder schreiben Sie eine E-Mail.',
    ],
    github: 'Quellcode auf GitHub',
    issues: 'Ein Problem melden',
  },
  roadmap: {
    h2: 'Was als Nächstes kommt',
    lede: 'Pläne für 2026 und 2027, keine Versprechen. Jeder Schritt erscheint erst, wenn er getestet ist.',
    items: [
      { when: 'Seit 2.7.0', title: 'Ein direkter Weg zu Ihrem Handy', text: 'Handy und PC versuchen zuerst eine direkte Verbindung, mit dem Relay als Rückfall. Das hängt von den Netzen ab und ist nicht immer möglich. Die Verschlüsselung bleibt in jedem Fall Ende zu Ende.' },
      { when: 'Als Nächstes', title: 'Die Android-App bei Google Play', text: 'Vom geschlossenen Test zur öffentlichen Version.' },
      { when: 'Als Nächstes', title: 'Eine Nebenfrage', text: 'Markieren Sie eine Stelle in einer Antwort oder in einem Dokument und fragen Sie in einem kleinen Fenster danach. Der Hauptchat wird nicht unterbrochen.' },
      { when: 'Später', title: 'Eine eigene Sandbox für Code', text: '„Ausführen“ bei Python-Codeblöcken funktioniert wieder ohne Docker, in einer eigenen Sandbox von StarkLLM.' },
      { when: 'Später', title: 'Lernen mit Ihren eigenen Dokumenten', text: 'StarkLLM prüft, was Sie schon wissen, erstellt einen Plan in Schritten, erklärt, lässt Sie üben und legt Lernkarten an. Alles auf Ihrem PC.' },
      { when: 'Später', title: 'Eine Wissenskarte Ihrer Dokumente', text: 'Die Aussagen Ihrer Dokumente als Karte, jede mit einem Link zu der Seite, von der sie stammt. Antworten können Abbildungen aus Ihren PDFs mit Anmerkungen zeigen.' },
      { when: 'Später', title: 'Eine laufende Web-Aufgabe lenken', text: 'Geben Sie einer Web-Aufgabe einen neuen Hinweis, während sie arbeitet, ohne sie anzuhalten. Lange Aufträge laufen im Hintergrund und gehen nach einem Neustart weiter, und eine Anzeige zeigt, wie viel vom Kontext des Modells belegt ist.' },
      { when: 'Laufend', title: 'Jede Seite in jeder Sprache', text: 'Diese Website in allen zehn Sprachen der App, mit Screenshots und Videos aus der App in jeder Sprache.' },
    ],
  },
  related: {
    h2: 'Verwandtes Projekt',
    text: 'StarkLLM ist Teil eines breiteren Interesses an datenschutzfreundlicher Datenverarbeitung. Kryptografische Ansätze für private Daten finden Sie auf homomorphicprivacy.com.',
  },
};
