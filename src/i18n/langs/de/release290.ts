// StarkLLM 2.9.0 (de): news pill, changelog entry and manual section, written from the release notes of the app
// (RELEASE_NOTES.md) in a shorter form, and the words of the first Mac version (`mac`, src/i18n/release290.ts).
// Nothing of it shows before the GitHub release is 2.9.0 or newer (src/i18n/release281.ts); the Mac download and the
// Mac requirements show only when that release has the Mac disk image.
export default {
  "tag": "Neu in 2.9.0",
  "pill": "StarkLLM für den Mac, Portugiesisch, Tabellen aus PDFs",
  "title": "StarkLLM für den Mac, Portugiesisch, Tabellen aus PDFs, Datumsangaben, die berechnet werden",
  "notes": "- **StarkLLM für den Mac.** Die erste Version für Macs mit Apple-Chip. Siehe „StarkLLM für den Mac“ weiter unten.\n- **Portugiesisch.** Die App, ihre Hilfe und der Installer sprechen jetzt Portugiesisch. Es ist die elfte Sprache.\n- **Tabellen in PDFs.** Eine Tabelle mit Linien in einer PDF lässt sich als Tabelle ansehen und als CSV- oder Excel-Datei speichern. Eine Antwort nennt die Zelle, aus der sie stammt, zum Beispiel „Tabelle 1, B2“. Eine PDF, die Sie vor dieser Version hinzugefügt haben, muss dafür erst neu eingelesen werden.\n- **Datumsangaben werden berechnet, nicht geraten.** Die Tage zwischen zwei Daten, die Tage bis zu einem Datum, Werktage und Daten im persischen Kalender berechnet das Programm, nicht das KI-Modell.\n- **Langsame Computer.** Eine Antwort, die zu lange dauert, geht nicht mehr verloren: Was geschrieben wurde, bleibt stehen, und StarkLLM sagt, was Sie tun können.\n- **Kleine PCs.** Antworten zu Ihren Dokumenten kommen auf einem PC mit wenig Arbeitsspeicher und ohne Grafikkarte schneller.\n- **Lange Chats auf Persisch, Arabisch und in anderen Schriften** behalten die Angaben von ihrem Anfang.\n- **Ein Brief, eine Antwort.** Eine Frage zu „diesem Brief“ wird nur aus diesem Brief beantwortet, nicht aus anderen Briefen im Arbeitsbereich.\n- **Schaltflächen, die sich erklären.** Zeigen Sie auf eine Schaltfläche des Eingabefelds oder drücken Sie lange darauf, und sie sagt, was sie tut.\n- **Gespeicherte E-Mails.** Eine .eml-Datei lässt sich als Dokument hinzufügen. Auch ihre Anhänge werden gelesen.\n- **Was StarkLLM über Sie weiß.** Sie können es ansehen, ändern und löschen und das Gedächtnis für jeden Arbeitsbereich ein- oder ausschalten. StarkLLM fragt, bevor es etwas aus einem Chat behält.\n- **Textgröße und Schriften.** Text von 85 bis 200 Prozent und eine Auswahl an Schriften. Eine davon ist bei Legasthenie leichter zu lesen.\n- **Einstellungen auf zehn übersichtlichen Seiten,** mit einem Papierkorb für Gelöschtes.\n- **Stimmen.** Diktieren in Ihren eigenen Sprachen und Vorlesen mit einer Stimme für jede Sprache.\n- **Ist dieser Brief gefälscht?** Die Frage, ob ein Brief Phishing oder gefälscht ist, bekommt in jeder Sprache die Prüfung auf Betrug.\n- **Sicherung.** Ein Arbeitsbereich, den Sie öffnen, während eine Sicherung läuft, verdirbt die Sicherung nicht mehr.\n- **Lange Chats.** Eine Antwort, die sich im Kreis drehte und gestoppt wurde, wird in späteren Antworten nicht mehr nachgeahmt.\n- **Unzensierte Modelle.** Die Modellverwaltung hat einen eigenen, geschlossenen Bereich für Modelle, bei denen andere die Ablehnungen entfernt haben. Jede Karte nennt den Hersteller, die Lizenz und unseren eigenen Test. Sie werden nie von selbst gewählt: Sie öffnen den Bereich und entscheiden. Sie stammen nicht von StarkLLM, und Sie sind verantwortlich für das, was Sie mit ihren Antworten tun. Sie werden für PCs mit einer Grafikkarte ab 8 GB angeboten.\n- **Cloud-Modelle.** Ein Modell, das auf den Servern von Ollama läuft, trägt die Markierung „Cloud“, und seine Antworten sagen, welches Modell sie geschrieben hat.\n- **Eigene Modelle.** Ein Modell, das Sie selbst mit Ollama erstellt haben, wird nie von selbst zum Chatmodell. Sie können es weiterhin in der Modellverwaltung wählen.\n- **Eine Anzeige oben** zeigt, ob StarkLLM „Verbunden“, „Offline“ oder „Vertraulich“ ist.\n- **Bald: Installation mit winget und Homebrew.** Nach der Veröffentlichung lässt sich StarkLLM auch im Terminal installieren: mit winget unter Windows und mit Homebrew auf dem Mac.\n- Weitere Sicherheitsverbesserungen und viele kleinere Korrekturen.\n\n### StarkLLM für den Mac (erste Version)\n\n- **Sie brauchen:** einen Mac mit Apple-Chip (M1 oder neuer), macOS 15 oder neuer, 8 GB Arbeitsspeicher (16 GB oder mehr sind besser), 15 GB freien Speicherplatz und [Ollama](https://ollama.com), das die KI-Modelle ausführt. Intel-Macs werden nicht unterstützt.\n- **Installieren:** Öffnen Sie die .dmg-Datei und ziehen Sie StarkLLM in den Ordner „Programme“. Die App ist signiert und von Apple geprüft.\n- **Macs mit weniger als 20 GB Arbeitsspeicher** bekommen bei einer Neuinstallation das kleinere KI-Modell.\n- **Noch nicht auf dem Mac:** Web-Aufgaben im eigenen Browserfenster von StarkLLM, das Terminal, Verbindungen, die ein Programm starten, das Aufnehmen des Mac-Tons in einer Besprechung und das selbstständige Installieren von Updates. StarkLLM meldet eine neue Version und öffnet die Download-Seite.\n\n### Die Android-App\n\n- **Portugiesisch.** Auch die Android-App spricht Portugiesisch.\n- **Tablets.** In einem breiten Fenster stehen die Liste der Chats und der offene Chat nebeneinander. Auf Persisch und Arabisch steht die Liste rechts.\n- **Sprache.** Ein Wechsel der Sprache ändert die ganze App auf einmal. Die Sprache lässt sich schon wählen, bevor das Handy mit dem PC gekoppelt ist.\n- **Was Sie getippt haben, bleibt,** wenn Sie das Tablet drehen und wenn Android die App im Hintergrund geschlossen hat.\n- **Eine neue Chat- und Startseite.** Die App sagt ehrlich, ob der PC erreichbar ist, und sie öffnet sich auch ohne ihn.\n\nAntworten hängen vom KI-Modell ab und können weiterhin falsch sein: Bitte prüfen Sie ein wichtiges Datum oder einen wichtigen Betrag am Brief.\n\nIhre Dokumente, Chats und der Suchindex bleiben, wie sie sind.",
  "manual": {
    "nav": "Neu in 2.9.0",
    "h2": "Neu in 2.9.0",
    "intro": "Mit StarkLLM 2.9.0 gibt es eine erste Version für Macs mit Apple-Chip, die App spricht Portugiesisch, Tabellen in PDFs lassen sich ansehen und speichern, und Datumsangaben berechnet das Programm statt des KI-Modells. Alles Neue aus 2.8.4 (weiter unten) gehört weiterhin dazu."
  },
  "mac": {
    "was": "Mac: demnächst. Die Mac-Version ist in den letzten Tests und erscheint bald, signiert mit unserem Apple-Entwicklerzertifikat.",
    "now": "Mac: Apple-Chip (M1 oder neuer) mit macOS 15 oder neuer. Intel-Macs werden nicht unterstützt.",
    "lede": "Kostenlos für Windows 10 und 11 und für Macs mit Apple-Chip. Ihre Dokumente bleiben auf Ihrem Computer.",
    "button": "v{v} für den Mac herunterladen (.dmg)",
    "h": "StarkLLM für den Mac (erste Version)",
    "os": "macOS {v} oder neuer",
    "chip": [
      "Prozessor",
      "Apple-Chip (M1 oder neuer). Intel-Macs werden nicht unterstützt."
    ],
    "ollama": [
      "Außerdem nötig",
      "Ollama, das die KI-Modelle ausführt (ollama.com)"
    ],
    "install": "Installation auf dem Mac: Öffnen Sie die .dmg-Datei und ziehen Sie StarkLLM in den Ordner „Programme“. Die App ist signiert und von Apple geprüft.",
    "notYet": "Noch nicht auf dem Mac: Web-Aufgaben im eigenen Browserfenster von StarkLLM, das Terminal, Verbindungen, die ein Programm starten, das Aufnehmen des Mac-Tons in einer Besprechung und das selbstständige Installieren von Updates. StarkLLM meldet eine neue Version und öffnet die Download-Seite.",
    "size": "Dateigröße für den Mac",
    "file": "Mac-Image",
    "verify": "Im Terminal auf dem Mac prüfen:",
    "terminal": "Auf dem Mac installieren Sie StarkLLM mit der .dmg-Datei von der Download-Seite.",
    "desc": "StarkLLM {v} für Windows und Mac herunterladen: ein kostenloser Open-Source-KI-Assistent, der aus Ihren Dokumenten antwortet. Installer und SHA-256.",
    "winButton": "v{v} für Windows herunterladen (.exe)",
    "termText": "Eine Zeile im Terminal lädt das neueste Release von GitHub, prüft die SHA-256-Prüfsumme, die Apple-Signatur und die Prüfung durch Apple und kopiert StarkLLM erst dann in den Ordner „Programme“.",
    "swap": [
      [
        "Windows 10 und 11, 64 Bit.",
        "Windows und Mac."
      ],
      [
        "· Windows 10 und 11 ·",
        "· Windows und Mac ·"
      ]
    ],
    "featuresNote": "Web-Aufgaben und das Terminal gibt es auf dem Mac noch nicht.",
    "metaSwap": [
      "Windows-PC",
      "Windows-PC oder Mac"
    ],
    "faqQ": "Gibt es eine Version für den Mac?",
    "heroMac": "Für den Mac herunterladen",
    "heroAny": "Kostenlos herunterladen",
    "metaMac": "Mac mit Apple-Chip"
  }
};
