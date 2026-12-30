// StarkLLM 2.10 (de): news pill, manual section, help note, three new help problems and feature points, written from
// the merged changes since 2.9.2 and the app's own help (frontend/help/en). The changelog entry (title, notes) comes
// with the release notes. Nothing of it shows before the GitHub release is 2.10.0 or newer (src/i18n/release281.ts).
export default {
  "tag": "Neu in 2.10",
  "pill": "Mit StarkLLM sprechen, Briefe übersetzen, Formulare ausfüllen",
  "manual": {
    "nav": "Neu in 2.10",
    "h2": "Neu in 2.10",
    "intro": "Mit StarkLLM 2.10 können Sie mit StarkLLM sprechen und die Antwort hören, einen Brief daneben in Ihrer Sprache lesen, sich bei einem PDF-Formular helfen lassen und einen Brief direkt in den Posteingang scannen. Alles Neue aus 2.9 (weiter unten) gehört weiterhin dazu.",
    "list": "- **Sprechen.** Halten Sie eine Taste gedrückt, sprechen Sie und hören Sie die Antwort. Ihre Stimme wird auf Ihrem Computer aufgeschrieben und nicht aufbewahrt. StarkLLM sagt immer, dass seine Stimme eine KI-Stimme ist.\n- **Einen Brief übersetzen.** In der Vorschau zeigt **Übersetzen** den Brief und eine Übersetzung in einfachen Worten nebeneinander, Absatz für Absatz. Nur ein Modell auf Ihrem Computer übersetzt. Es gilt das Original.\n- **PDF-Formulare.** StarkLLM listet die Felder eines Formulars auf und erklärt jedes mit **Was trage ich hier ein?**. **Ausfüllen** schlägt nur vor, was es aus Ihrem Gedächtnis weiß, und sagt, woher es kommt. Dann speichern oder drucken Sie das Formular.\n- **Einen Brief scannen.** Im **Posteingang** scannt ein Scanner in Ihrem Heimnetz direkt in StarkLLM. Alle Seiten werden zu einer PDF.\n- **Temporärer Chat.** Ein Chat, der nicht gespeichert und nicht gemerkt wird. Er verschwindet, wenn Sie ihn schließen.\n- **In einem Chat zurückgehen.** **Bis hierhin zurückspulen** nimmt die späteren Nachrichten heraus, und **Neuer Chat ab hier** beginnt an dieser Stelle einen neuen Chat. Entfernte Nachrichten kommen in den Papierkorb.\n- **StarkLLM mit Windows Hello sperren.** Standardmäßig aus. Solange StarkLLM gesperrt ist, bleiben Ihre Chats verborgen, und Ihr Handy kann es nicht benutzen.\n- **Fristen als Kalender.** Die Fristen lassen sich als Liste oder als Kalender anzeigen, auf Persisch mit dem persischen Kalender.\n- **Eine Frage vor Geheimnissen.** Wenn eine Nachricht wie ein Passwort, eine PIN, ein Code, eine Kartennummer oder eine IBAN aussieht, fragt StarkLLM, bevor es sie sendet."
  },
  "help": "Neu in 2.10: Sprechen, einen Brief übersetzen, PDF-Formulare, die Scan-Schaltfläche im Posteingang, der temporäre Chat und die Sperre mit Windows Hello. Das Hilfezentrum in der App (F1) erklärt jede dieser Funktionen.",
  "problems": {
    "h": "Neu in 2.10",
    "items": [
      {
        "q": "29. Sprechen hört mich nicht, oder ich höre keine Antwort",
        "cause": "Sprechen braucht das Mikrofon, ein Sprachmodell auf Ihrem Computer und eine Stimme für die Sprache der Antwort. Ohne eine Stimme für diese Sprache wird die Antwort nur geschrieben.",
        "fix": [
          "Erlauben Sie das Mikrofon für StarkLLM in den Windows-Einstellungen (Datenschutz > Mikrofon) oder auf dem Mac in den Systemeinstellungen (Datenschutz & Sicherheit > Mikrofon).",
          "Halten Sie die Taste die ganze Zeit gedrückt, während Sie sprechen, oder schalten Sie „Zum Starten und Beenden tippen“ ein. Ein viel zu kurzer Druck wird ignoriert.",
          "Prüfen Sie, ob „Antworten vorlesen“ eingeschaltet ist. Fügen Sie eine Stimme unter Einstellungen > Aussehen und Sprache > Sprachen hinzu.",
          "Wenn die Stimme sich selbst unterbricht, benutzen Sie Kopfhörer oder schalten Sie „Durch Sprechen unterbrechen“ aus."
        ]
      },
      {
        "q": "30. „Kein Scanner gefunden“",
        "cause": "Der Scanner und der Computer müssen im selben Heimnetz sein, und der Privatsphäre-Schalter muss auf „Verbunden“ stehen. Manche Scanner antworten nicht auf die Suche.",
        "fix": [
          "Schalten Sie den Scanner ein und wecken Sie ihn auf. Prüfen Sie, dass er nicht in einem Gastnetz ist.",
          "Stellen Sie den Privatsphäre-Schalter oben auf „Verbunden“.",
          "Tippen Sie die Adresse des Scanners ein (zum Beispiel 192.168.1.40) und wählen Sie „Scanner hinzufügen“. Die Adresse steht auf dem Display des Scanners oder in der Geräteliste Ihres Routers.",
          "Wenn Ihr Scanner nicht über das Netz scannen kann, lassen Sie ihn in einen Ordner speichern und fügen Sie diesen Ordner unter Einstellungen > Dokumente und Briefe > Briefe aus einem Ordner hinzu."
        ]
      },
      {
        "q": "31. „Zum Übersetzen braucht es ein Modell, das auf diesem Computer läuft“",
        "cause": "StarkLLM übersetzt einen Brief nur mit einem KI-Modell auf Ihrem Computer, nie mit einem Cloud-Modell.",
        "fix": [
          "Wählen Sie in der Modellverwaltung ein Modell, das auf diesem Computer läuft, und drücken Sie dann noch einmal „Übersetzen“.",
          "Ein sehr langer Brief wird in Teilen übersetzt. „Stoppen“ beendet das; das bereits Übersetzte bleibt."
        ]
      }
    ]
  },
  "features": {
    "documents": [
      {
        "k": "Einen Brief übersetzen",
        "v": "Drücken Sie in der Vorschau auf „Übersetzen“: Der Brief und eine Übersetzung in einfachen Worten stehen nebeneinander, Absatz für Absatz. Beträge, Daten und IBANs werden mit dem Original verglichen. Nur ein Modell auf Ihrem Computer übersetzt, und es gilt das Original."
      },
      {
        "k": "PDF-Formulare",
        "v": "StarkLLM listet die Felder eines PDF-Formulars auf und erklärt jedes in einfachen Worten mit „Was trage ich hier ein?“. „Ausfüllen“ schlägt nur vor, was es aus Ihrem Gedächtnis weiß, und sagt, woher es kommt. Steuer-, Ausweis- und Bankkontonummern tippen Sie selbst ein. Dann speichern oder drucken Sie das Formular."
      },
      {
        "k": "In einem Chat zurückgehen",
        "v": "„Bis hierhin zurückspulen“ nimmt die späteren Nachrichten aus einem Chat heraus, und „Neuer Chat ab hier“ beginnt an dieser Stelle einen neuen Chat. Entfernte Nachrichten kommen in den Papierkorb und lassen sich zurückholen."
      }
    ],
    "privacy-switch": [
      {
        "k": "Temporärer Chat",
        "v": "Für eine Frage, von der nichts bleiben soll: Ein temporärer Chat wird nicht gespeichert, nicht gemerkt und nicht in der Suche gefunden. Er verschwindet, wenn Sie ihn schließen."
      },
      {
        "k": "Sperren mit Windows Hello",
        "v": "Standardmäßig aus. StarkLLM fragt beim Start und nachdem Sie weg waren nach Windows Hello. Bis dahin bleiben Ihre Chats verborgen, und Ihr Handy kann StarkLLM nicht benutzen. Die Sperre verbirgt StarkLLM; sie verschlüsselt nichts."
      }
    ],
    "inbox": [
      {
        "k": "Fristen als Kalender",
        "v": "Zeigen Sie die Fristen als Liste oder als Kalender an. Auf Persisch verwendet der Kalender die persischen Monate."
      },
      {
        "k": "Eine Karte für jede Frist",
        "v": "Die Startseite zeigt für jede anstehende Frist eine Karte mit der Schaltfläche „Fertig“."
      }
    ],
    "safety": [
      {
        "k": "Eine Frage vor Geheimnissen",
        "v": "Wenn eine Nachricht wie ein Passwort, eine PIN, ein Code, eine Kartennummer oder eine IBAN aussieht, fragt StarkLLM, bevor es sie sendet."
      }
    ],
    "scans": [
      {
        "k": "Einen Brief scannen",
        "v": "Im Posteingang scannt ein Scanner in Ihrem Heimnetz direkt in StarkLLM, ohne dass Sie einen Treiber installieren müssen. Alle Seiten werden zu einer PDF. Der Privatsphäre-Schalter muss auf „Verbunden“ stehen, und die Seiten gehen nur vom Scanner zu Ihrem Computer."
      }
    ],
    "voice": [
      {
        "k": "Sprechen",
        "v": "Halten Sie eine Taste gedrückt, sprechen Sie und hören Sie die Antwort. Ihre Stimme wird auf Ihrem Computer aufgeschrieben und nicht aufbewahrt. Sie können die Stimme mit Esc oder durch Sprechen stoppen. StarkLLM sagt immer, dass seine Stimme eine KI-Stimme ist, kein Mensch."
      }
    ]
  }
};
