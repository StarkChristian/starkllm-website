// StarkLLM 2.8.1 (de): news pill, changelog entry, manual section, help note and feature points, translated from the
// release notes of the app (PR 505, RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.1 or newer
// (src/i18n/release281.ts), so an early merge is harmless.
export default {
  "tag": "Neu in 2.8.1",
  "pill": "Hilfe an Bord, lange Chats, die sich erinnern",
  "title": "Hilfe an Bord, lange Chats mit besserem Gedächtnis, klarere Antworten aus Ihren Dokumenten",
  "notes": "- **Hilfe an Bord.** Ein kurzer Rundgang beim ersten Start und ein Hilfe-Center in der App. Lucy beantwortet Fragen zu StarkLLM aus der Hilfe auf diesem PC. Dazu ein Formular für Support-Anfragen und Vorschläge; Ihre Nachrichten werden 90 Tage aufbewahrt.\n- **Lange Chats merken sich mehr.** Eine laufende Zusammenfassung behält frühe Fakten. Eine Anzeige zeigt, wie voll das Gespräch ist, und unter Einstellungen › Chat wählen Sie die Größe. Eine angeheftete Nachricht bleibt Wort für Wort erhalten, ein angeheftetes Dokument wird in jeder Antwort genannt.\n- **Bessere Antworten aus Ihren Dokumenten.** Ein kleiner Arbeitsbereich wird ganz gelesen. In größeren werden die besten Passagen jedes Dokuments genutzt, auf PCs mit genug Speicher dreimal so viele wie bisher. Gescannte Briefe und Gehaltsabrechnungen findet die Suche jetzt zuverlässiger.\n- **Richtige Daten und Wochentage.** StarkLLM bestimmt den Wochentag eines Datums selbst, statt das KI-Modell zählen zu lassen. Nennt eine Antwort ein falsches Fristdatum oder einen falschen Wochentag, ergänzt StarkLLM eine Zeile mit dem richtigen.\n- **Saubere Antworten.** Die eigenen Überlegungen des Modells erscheinen nicht mehr mitten in einer Antwort.\n- **Kein stilles Warten.** Während ein Modell lädt, sagt die App das. Antwortet es nicht innerhalb von drei Minuten, versucht sie es noch einmal und zeigt dann eine klare Meldung.\n- **Mehr Betrugsanzeichen.** Typische Betrugsmuster in E-Mails und SMS, etwa eine „gesperrte Karte“, für die Sie PIN oder TAN bereithalten sollen, bekommen jetzt eine deutliche Warnung; ebenso eingefügte Kurznachrichten mit einem Link ohne „http“. Fragen Sie bei einem verdächtigen Brief oder einer SMS „Soll ich das bezahlen?“, steht die Warnung vor der Antwort. Kontonummer und Empfängername der Betrüger werden darin nicht wiederholt. Diese Warnungen helfen, können aber nicht jeden Betrug erkennen.\n- **n8n aus dem Chat.** StarkLLM kann Ihre n8n-Workflows über den MCP-Zugang von n8n auflisten, erklären, erstellen, ändern und testen. Bevor es einen Workflow einschaltet oder löscht, fragt es Sie, und vor jeder Änderung legt es eine Sicherung an. Fehler werden in der Sprache der App angezeigt. n8n ist ein eigenes Programm; StarkLLM enthält es nicht.\n- **Web-Aufgaben, die Sie prüfen können.** Eine Web-Aufgabe notiert, was sie gefunden hat, und meldet „erledigt“ nur mit Beleg.\n- **Kritzel-Nacht** ist das neue Standard-Aussehen für alle, die nie ein Farbschema gewählt haben.\n- **Handy ohne Scannen verbinden.** Unter Einstellungen › Telefon gibt es neben dem QR-Code zum Koppeln jetzt die Schaltfläche „Link kopieren“.\n- **Sicherere Updates.** Jeder Update-Fehler wird angezeigt, und die Engine startet erst, wenn alle ihre Dateien vollständig sind. Vor jedem Update wird eine Kopie Ihrer Daten angelegt.\n- Viele kleinere Fehlerbehebungen.\n\nIhre Dokumente, Chats und Ihr Suchindex bleiben, wie sie sind.\n\n**Ab 2.0.7:** Einstellungen › Über StarkLLM › „Nach Updates suchen“ › „Herunterladen und installieren“.",
  "manual": {
    "nav": "Neu in 2.8.1",
    "h2": "Neu in 2.8.1",
    "intro": "StarkLLM 2.8.1 bringt Hilfe in die App, lange Chats, die sich mehr merken, klarere Antworten aus Ihren Dokumenten und eine bessere Prüfung auf Betrugsnachrichten. Alles, was in 2.8.0 und früheren Versionen neu war (unten), gehört weiter zur App."
  },
  "help": "Seit 2.8.1 hat die App ihre eigene Hilfe: einen kurzen Rundgang beim ersten Start, ein Hilfe-Center (F1), Lucy, die Fragen zu StarkLLM aus der Hilfe auf Ihrem PC beantwortet, und ein Formular für Support-Anfragen und Vorschläge.",
  "features": {
    "documents": [
      {
        "k": "Lange Chats",
        "v": "Eine laufende Zusammenfassung behält frühe Fakten, und eine Anzeige zeigt, wie voll das Gespräch ist. Die Größe wählen Sie unter Einstellungen › Chat. Eine angeheftete Nachricht bleibt Wort für Wort erhalten."
      },
      {
        "k": "Bessere Antworten aus Dokumenten",
        "v": "Ein kleiner Arbeitsbereich wird ganz gelesen. In größeren werden die besten Passagen jedes Dokuments genutzt."
      },
      {
        "k": "Richtige Daten",
        "v": "Nennt eine Antwort ein falsches Fristdatum oder einen falschen Wochentag, ergänzt StarkLLM eine Zeile mit dem richtigen."
      }
    ],
    "scans": [
      {
        "k": "Gescannte Briefe",
        "v": "Gescannte Briefe und Gehaltsabrechnungen findet die Suche jetzt zuverlässiger."
      }
    ],
    "safety": [
      {
        "k": "Verdächtige Briefe und SMS",
        "v": "Fragen Sie „Soll ich das bezahlen?“, steht die Betrugswarnung vor der Antwort. Kontonummer und Empfängername der Betrüger werden nicht wiederholt. Warnungen helfen, können aber nicht jeden Betrug erkennen."
      }
    ],
    "tools": [
      {
        "k": "n8n aus dem Chat",
        "v": "Mit Ihrem eigenen n8n kann StarkLLM Ihre Workflows über den MCP-Zugang von n8n auflisten, erklären, erstellen, ändern und testen. Bevor es einen Workflow einschaltet oder löscht, fragt es, und vor jeder Änderung legt es eine Sicherung an. n8n ist ein eigenes Programm; StarkLLM enthält es nicht."
      }
    ],
    "themes": [
      {
        "k": "Kritzel-Nacht als Standard",
        "v": "Wer nie ein Farbschema gewählt hat, sieht StarkLLM in Kritzel-Nacht."
      }
    ]
  }
};
