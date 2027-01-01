// StarkLLM 2.10 (de): news pill, manual section, help note, three new help problems and feature points, written from
// the merged changes since 2.9.2 and the app's own help (frontend/help/en), and the changelog entry
// (title, notes) from the release notes (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.10.0 or newer (src/i18n/release281.ts).
export default {
  "tag": "Neu in 2.10",
  "pill": "Mit StarkLLM sprechen, Briefe übersetzen, Formulare ausfüllen",
  "title": "Mit StarkLLM sprechen, in einem Chat zurückgehen und ein Eingabefeld, das erst nachfragt",
  "notes": "- **Sprechen.** Halten Sie eine Taste gedrückt, sprechen Sie und hören Sie die Antwort. StarkLLM schreibt auf, was Sie gesagt haben, zeigt es einen Moment an, damit Sie abbrechen können, und liest die Antwort vor, während sie geschrieben wird. Sie können die Stimme durch Sprechen stoppen. Zu Beginn sagt StarkLLM, dass es eine KI ist, und das Fenster zeigt „Computerstimme“, während es spricht. Sprechen liest dieselbe Antwort wie der Chat, mit jeder Zahl so, wie sie geschrieben ist. Es funktioniert auch mit Tastatur und Screenreader. Die Stimme läuft auf Ihrem Computer.\n- **In einem Chat zurückgehen.** „Bis hierhin zurückspulen“ verschiebt die späteren Nachrichten in den Papierkorb, und „Rückgängig“ holt sie zurück. „Neuer Chat ab hier“ kopiert den Chat bis zu einer Nachricht und macht von dort weiter.\n- **Temporärer Chat.** Ein Chat, der nicht gespeichert wird. Er steht in keiner Liste, Suche oder Sicherung, er liest und schreibt nie das Gedächtnis, und er wird endgültig entfernt, wenn Sie ihn schließen.\n- **Ein Passwort im Chat.** Wenn eine Nachricht ein Passwort, eine PIN, einen Code oder eine Kartennummer enthält, fragt das Eingabefeld nach, bevor es sie sendet. „Merken“ fragt nach, bevor es einen solchen Text behält. Eine IBAN hält eine Nachricht nicht an, und sie wird nie im Gedächtnis behalten.\n- **Von einem Netzwerkscanner scannen.** StarkLLM findet einen Scanner in Ihrem Heimnetz (eSCL), prüft ihn und scannt einen Brief direkt in den Posteingang. Ein gespeicherter Scanner lässt sich entfernen. Mehrere Seiten werden zu einer PDF. Die Texte zum Scannen sind einfacher, in jeder Sprache.\n- **Handy: ein Brief mit mehreren Seiten.** Der Computer kann die Fotos eines Briefs zu einer PDF machen. Die Handy-Apps werden das in einer späteren Version nutzen.\n- **Handy: der richtige Brief.** Eine Frage vom Handy wird aus dem Brief beantwortet, den Sie gerade gesendet oder gezeigt haben, nicht aus einem anderen. Das gilt auch, wenn Sie einen Brief in einem Chat anhängen oder dort fotografieren, und wenn mehrere neue Briefe zusammen ankommen.\n- **Handy: mehr.** Das Handy zeigt die Fristen und Hinweise der nächsten 30 Tage, und Erinnerungen kommen auch, wenn der Computer aus ist. Ein neues Handy wird erst gekoppelt, nachdem Sie am Computer auf „Erlauben“ gedrückt haben, und Handy und Computer zeigen dieselben sechs Ziffern. Das Zertifikat des Computers wird erneuert, ohne dass Sie neu koppeln müssen. Unterwegs erscheint „Nicht erreichbar“ innerhalb von 15 Sekunden und sagt, warum.\n- **Sprechen: ein stummes Mikrofon.** Wenn sich das Mikrofon nicht öffnet oder keinen Ton liefert, beendet Sprechen den Beitrag jetzt mit einer Meldung, statt zu warten. Wenn Sie die Taste losgelassen haben, bevor das Mikrofon offen war, sagt das Fenster, warum.\n- **Sprechen: ein Sprachmodell mit vielen Fehlern.** Bevor Sie zum ersten Mal sprechen, sagt Sprechen, wenn das Sprachmodell in Ihrer Sprache viele Fehler macht (Persisch, Arabisch und jetzt auch Hindi). Ein besseres Modell ist nur einen Klick entfernt (**Herunterladen**). Es wird erst geladen, wenn Sie zustimmen.\n- **Handy: den Code scannen.** Die Kamera auf Android liest den Kopplungscode leichter, und nach 10 Sekunden ohne Ergebnis sagt die App, was Sie versuchen können: den Bildschirm des Computers dunkler stellen oder die Kamera schließen und den Link einfügen. Wenn der Computer das Handy nicht angenommen hat, öffnet **Erneut scannen** die Kamera noch einmal. Die Kamera öffnet sich erst, wenn Sie tippen, nicht von selbst.\n- **Handy: die iPhone-Kamera für den Code.** Die iPhone-Kamera stellt auf die Bildmitte scharf, zoomt ein wenig heran, sodass Sie das Handy nicht so nah halten müssen, und misst das Licht auf dem Code. Nach 10 Sekunden ohne Ergebnis sagt die Seite, was Sie versuchen können: den ganzen Code zeigen, aus etwa 30 cm Abstand, den Bildschirm des Computers dunkler stellen oder den Link einfügen.\n- **Hinweise vor Fristen.** Die Startseite zeigt für jede Frist eine Karte mit der Schaltfläche „Fertig“. StarkLLM weist auch auf den letzten Tag hin, an dem Sie einen Vertrag kündigen können, und zählt vor der letzten Stufe die Werktage. Sie können die Hinweise für einen einzelnen Brief in der Fristenliste wieder einschalten.\n- **Ein Kalender der Fristen.** Die Fristen lassen sich als Liste oder als Kalender anzeigen. Der Kalender reicht bis zu zwei Monate zurück. Auf Persisch wird der Sonnen-Hidschra-Kalender verwendet.\n- **Korrekturen bei „Merken“.** Eine gespeicherte Erinnerung behält den Arbeitsbereich und den Chat ihrer Nachricht, auch wenn Sie vor dem Speichern einen anderen Chat öffnen. Wenn das Gedächtnis aus ist, sagt „Merken“ das und bietet an, es einzuschalten. In einem neuen Arbeitsbereich ist das Gedächtnis aus, bis Sie es einschalten.\n- **Kassenbons und Daten.** Ein Kassenbon, der allein auf einem Scanner liegt, wird ein zweites Mal gelesen, mit sanft angehobenem Kontrast, und StarkLLM findet darauf viel mehr Angaben. Ein Datum, das mit dem Jahr beginnt und in der Mitte keinen Monat hat, etwa 1305/21/06, wird als schwer lesbar benannt. Die Zeilen neben einem ausgefüllten Logo werden gelesen, sodass der Absender nicht mehr wegfällt. Die Lesetests enthalten jetzt mehr Briefe auf Französisch, Spanisch, Italienisch, Chinesisch und Japanisch sowie Kassenbons aus Geschäften.\n- **Schnellere Antworten auf kleinen Computern.** Ein kleiner Computer behält das Chat-Modell zwischen den Fragen geladen, stellt pro Frage nur eine Suchanfrage für Dokumente, Erinnerungen und frühere Chats und nutzt den Chat für Nebenanfragen weiter. Die Zusammenfassung des Chats wird vor der Antwort erstellt. Viele Anfragen zugleich warten nicht mehr aufeinander. Wenn ein Modell beim Laden zehn Minuten lang nichts sagt, hält die Seite an und sagt das.\n- **Das Modell, das zu Ihrer Sprache passt.** StarkLLM antwortet mit dem KI-Modell auf Ihrem Computer, das die Sprache Ihrer Nachricht am besten schreibt. Es wählt nur zwischen Modellen, die schon da sind, und lädt nichts herunter. Ein Schalter in den Einstellungen schaltet das aus, und ein Modell, das Sie selbst gewählt haben, bleibt. Ein einmaliger Tipp nennt ein besseres Modell, das nicht installiert ist. Neue Installationen auf kleinen Computern erhalten ein Modell, das Arabisch und Japanisch besser schreibt.\n- **Einen Brief übersetzen.** Das Original und eine Übersetzung in einfachen Worten stehen nebeneinander. StarkLLM prüft Beträge, Daten und Namen in jedem Absatz.\n- **PDF-Formulare.** StarkLLM zeigt die Felder eines PDF-Formulars und erklärt „Was trage ich hier ein?“. Angaben, die es kennt, füllen die Felder, und Sie können das ausgefüllte Formular drucken.\n- **StarkLLM sperren.** Die App kann beim Start und nachdem Sie weg waren nach Windows Hello fragen (Touch ID auf einem Mac). Das ist standardmäßig aus. Wenn sich Windows Hello gar nicht benutzen lässt (entfernt, ausgeschaltet oder funktioniert nicht), sagt die Sperrseite, dass sich StarkLLM auch öffnet, nachdem Sie den Computer gesperrt (Windows-Taste + L) und sich wieder bei Windows angemeldet haben.\n- **Neue Sprachen.** Russisch, Hindi und Indonesisch, in der App, in der Hilfe und auf Android. Android spricht außerdem das Portugiesisch Portugals, und zehn Texte, die noch brasilianische Wörter zeigten, sind jetzt in diesem Portugiesisch.\n- **„Computer“ statt „PC“.** Die App, die Handy-Apps und die Hilfe sagen jetzt „Computer“. Die Zeile zum Datenschutz lautet: „StarkLLM sendet nichts, solange Sie keine Online-Funktion einschalten.“\n- **Diese Antwort melden.** Sie können eine Antwort am Computer und auf Android melden. Die Meldung bleibt auf dem Computer.\n- **Hilfe.** „Was kann ich noch tun?“ im Hilfezentrum verweist auf Web-Aufgaben, n8n und Ihr Handy. Neue Hilfeseiten zu Sprechen, Tastatur und Screenreader, Formularen, Gedächtnis, temporärem Chat, Scannen, Terminal-Fragen und n8n-Versionen. Eine Seite „Was ist neu in StarkLLM 2.10“ führt die Änderungen in einfachen Worten auf.\n- **Verbindungen.** Eine Seite mit einer geprüften Liste: Jeder Eintrag zeigt seine Plattformen. Paperless-ngx, Nextcloud und Zeit sind neu, und MarkItDown und Docling lassen sich installieren. Ein Werkzeug bekommt nur die Dateien in den Ordnern, die Sie gewählt haben. Jede Installation fragt Sie vorher. Eine Nextcloud im Internet braucht https.\n- **Fragen vor Schritten.** Web-Aufgaben und Werkzeuge verwenden für riskante Schritte eine gemeinsame Bestätigungskarte. Die Frage zu einem Terminal-Befehl zeigt den Befehl selbst, seine Teile und verborgene Zeichen. „Für diese Aufgabe erlauben“ wird nur bei Befehlen angeboten, die sich ein Git-Projekt nur ansehen. Web-Aufgaben gehen vorsichtiger mit Webseiten um.\n- **n8n.** StarkLLM bittet Sie, eine aktuelle n8n-Version zu verwenden und sie aktuell zu halten.\n- **Bessere Antworten.** Eine Antwort, die misslingt, bekommt einen weiteren gezielten Versuch. Eine Antwort zu einem Betrugsbrief rät nie zu dem, was der Brief verlangt. Ein Betrag stammt nur aus dem Brief, nach dem Sie gefragt haben, und der Kurzname einer Behörde oder Stelle findet ihren vollen Namen. Beträge richten sich nach der Sprache der App. Eine Meinung über StarkLLM wird aus seinen eigenen Fakten beantwortet, ohne Websuche. Persische und arabische Betreffwörter benennen den Brief.\n- **Lange Chats.** Ihre dauerhaften Anweisungen bleiben im Hintergrund und werden in Antworten nicht wiederholt.\n- **Daten auf Russisch und Hindi.** Bei Briefen auf Russisch und Hindi wird der Tag zuerst gelesen, wie im größten Teil Europas.\n- **Ein Absturz während eines Updates.** Wenn der Computer mitten in einem Schreibvorgang stehen bleibt, startet StarkLLM danach trotzdem. Die Kopie Ihrer Daten, die vor einem Update angelegt wird, wird zuerst unter einem vorläufigen Namen geschrieben, sodass eine abgebrochene Kopie nie wie eine fertige aussieht.\n- **Ein schnellerer Start.** Die Engine von StarkLLM startet etwa 3,5 Sekunden schneller, weil ihre größten Prüfungen auf Betrugsbriefe erst vorbereitet werden, wenn der erste Brief sie braucht.\n- **Belegte Datenbank.** Wenn ein anderer Teil von StarkLLM gerade speichert, wartet eine Anfrage jetzt bis zu 30 Sekunden, statt nach 5 abzubrechen.\n- **Mac: kein Einfrieren.** Eine Frage von macOS zum Schlüsselbund lässt StarkLLM nicht mehr einfrieren.\n- **Mac: Handys bleiben gekoppelt.** Wenn die Frage zum Schlüsselbund noch nicht beantwortet ist oder Sie „Nicht erlauben“ antworten, behält StarkLLM das Zertifikat der Handy-Verbindung. Ihre Handys bleiben gekoppelt und müssen nicht neu gekoppelt werden.\n- **Endgültig löschen.** Daten, die Sie endgültig löschen, werden in der Datenbank überschrieben und nicht nur als frei markiert. Beim ersten Start nach dem Update wird die Datenbank einmal neu geschrieben, nachdem eine Kopie davon angelegt wurde, und nur, wenn genug freier Speicherplatz vorhanden ist. Der Startbildschirm sagt das, und es kann ein paar Minuten dauern. In einem gemeinsamen Arbeitsbereich zeigt die Aktivität „ein gelöschtes Dokument“ anstelle des Namens eines Dokuments, das Sie endgültig gelöscht haben. Wenn das Neuschreiben fehlschlägt, zum Beispiel weil kein Platz vorhanden ist, wird es eine Woche später noch einmal versucht und nicht bei jedem Start, und die dafür angelegte Kopie ersetzt nie die Kopie, die vor einem Update angelegt wurde.\n- **29. Februar.** Ein Satz über den 29. Februar ohne Jahreszahl, zum Beispiel über Schaltjahre, bekommt keine falsche Korrekturzeile mehr.\n- **Sprechen: Die ersten Wörter bleiben erhalten.** Wenn Sie in die Stimme hineinsprechen, gehen die ersten Wörter, die Sie sagen, nicht mehr verloren: sie werden mit dem Rest Ihres Beitrags gesendet.\n- **Sprechen: die Pause.** „Senden, wenn ich aufhöre zu sprechen“ wartet in jeder Sprache auf 1,2 Sekunden Stille, sodass eine Denkpause Ihren Beitrag nicht mehr zu früh sendet.\n- **PDF-Formulare: Ihre Felder bleiben.** Die Werte, die Sie eingetippt haben, bleiben, wenn Sie „Zurück zu den Feldern“ gehen und wiederkommen. „Ausgefüllte Kopie speichern“ reagiert sofort, auch auf einem langsamen Computer.\n- **Handy: Der Code ist leichter zu lesen.** Der Kopplungscode unter Einstellungen → Telefon ist größer und steht auf einem weißen Rand, auch im dunklen Design.\n- **Handy: weg und wieder da.** Eine geöffnete Handy-App bemerkt innerhalb von etwa 15 Sekunden, dass der Computer nicht mehr erreichbar oder wieder da ist. Wenn der Computer das Handy entfernt hat, sagt die App, dass es nicht mehr gekoppelt ist.\n- **Handy: ein Dokument in einem Chat.** Auf Android erscheint ein Dokument, das Sie in einem Chat anhängen, als kleines Etikett über dem Eingabefeld, bis die Antwort da ist. Auf dem iPhone geht es mit Ihrer nächsten Frage mit, wie auf Android.\n- **iPhone: Texte erneut gelesen.** 26 Texte der iPhone-App auf Spanisch, Französisch, Italienisch, Türkisch, Arabisch, Persisch, Chinesisch und Japanisch wurden korrigiert, zum Beispiel Namen von Schaltflächen und Einstellungen, die von der App abwichen.\n- **iPhone: VoiceOver und große Schrift.** VoiceOver liest den Monat eines Datums als Wort vor. Bei großer Schrift wachsen Lucy und der Punkt einer Frist mit, und Chat-Titel werden nicht abgeschnitten.\n- **Diese Antwort melden, auf dem Handy.** Eine Meldung, die auf dem Handy gemacht oder zurückgenommen wird, erscheint innerhalb von etwa 20 Sekunden in dem Chat, der am Computer geöffnet ist.\n- **Menüs.** Die Menüs unter der ersten Antwort liegen über den Schaltflächen neben dem Chat.\n- **Das Protokoll nennt keine Dokumente.** Das Protokoll der Engine nennt ein Dokument nur mit einer Nummer, nicht mit seinem Namen. Das Protokoll der Engine ohne Docker behält nur seine letzten drei Starts.\n- **Kleine Computer: Die Zusammenfassung wartet.** Auf einem kleinen Computer wird die Zusammenfassung eines langen Chats erstellt, wenn im Chat Ruhe ist, sodass sie nicht mehr mit Ihrer nächsten Frage konkurriert.\n- **Russisch, Hindi und Indonesisch: Das Eingabefeld fragt zuerst nach.** Die Prüfung, bevor eine PIN, ein Einmalcode oder ein Passwort gesendet oder gespeichert wird, kennt jetzt die Wörter dafür auf Russisch, Hindi und Indonesisch.\n- **Handy: ein öffentliches Netzwerk.** Wenn Windows Ihr Heimnetz als „Öffentlich“ einstuft, bietet Einstellungen → Telefon eine Schaltfläche an, die die Netzwerkeinstellungen von Windows öffnet. StarkLLM selbst ändert dort nichts.\n- **Android: leichter zu treffen.** Jede Schaltfläche der Android-App hat eine Tippfläche von mindestens 48 dp, auch bei vergrößerter Anzeige. Das Aussehen bleibt, wie es war.\n- **Handy: Fotos eines Briefs.** Ein Brief mit mehreren Fotos vom Handy wird vom Computer nicht mehr abgelehnt, wenn die Handy-Verbindung ihn durchlässt.\n- **Scanner: PDF-Seiten.** Seiten einer PDF, die von einem Scanner stammen, werden einzeln und in begrenzter Größe gelesen, und ein Scanvorgang fasst nur so viele Seiten, wie er zulässt. Eine beschädigte PDF führt zu einem Scannerfehler statt zu einem Absturz.\n- **Sprachfunktion.** Die Audiobibliothek der Engine ist auf die Version festgelegt, die mit dem Sprachmodell funktioniert, sodass eine neuere Version die Sprachfunktion nicht mehr lahmlegen kann.\n- **Sorgsam mit Ihren Daten im Alltag.** StarkLLM kopiert eine ältere Datenbank, bevor diese Version sie ändert. Ein Sicherungstest prüft die gespeicherten Suchdaten genau. Es gibt nie eine zweite Engine auf denselben Daten. Das Symbol im Infobereich sagt, dass „Vertraulich“ keine Dokumente hinausschickt.\n- **Quellcode der GPL-Teile.** Die genauen Versionen, das schriftliche Angebot und die Quelldateien liegen jeder Version bei.\n- **Themes.** Der Kontrast jedes Themes wird so geprüft, wie es gezeichnet wird, und dort korrigiert, wo er zu niedrig war.\n- Viele kleinere Korrekturen.\n\nIhre Dokumente und Chats bleiben, wie sie sind.",
  "manual": {
    "nav": "Neu in 2.10",
    "h2": "Neu in 2.10",
    "intro": "Mit StarkLLM 2.10 können Sie mit StarkLLM sprechen und die Antwort hören, einen Brief daneben in Ihrer Sprache lesen, sich bei einem PDF-Formular helfen lassen und einen Brief direkt in den Posteingang scannen. Alles Neue aus 2.9 (weiter unten) gehört weiterhin dazu.",
    "list": "- **Sprechen.** Halten Sie eine Taste gedrückt, sprechen Sie und hören Sie die Antwort. Ihre Stimme wird auf Ihrem Computer aufgeschrieben und nicht aufbewahrt. StarkLLM sagt immer, dass seine Stimme eine KI-Stimme ist.\n- **Einen Brief übersetzen.** In der Vorschau zeigt **Übersetzen** den Brief und eine Übersetzung in einfachen Worten nebeneinander, Absatz für Absatz. Nur ein Modell auf Ihrem Computer übersetzt. Es gilt das Original.\n- **PDF-Formulare.** StarkLLM listet die Felder eines Formulars auf und erklärt jedes mit **Was trage ich hier ein?**. **Ausfüllen** schlägt nur vor, was es aus Ihrem Gedächtnis weiß, und sagt, woher es kommt. Dann speichern oder drucken Sie das Formular.\n- **Einen Brief scannen.** Im **Posteingang** scannt ein Scanner in Ihrem Heimnetz direkt in StarkLLM. Alle Seiten werden zu einer PDF.\n- **Temporärer Chat.** Ein Chat, der nicht gespeichert und nicht gemerkt wird. Er verschwindet, wenn Sie ihn schließen.\n- **In einem Chat zurückgehen.** **Bis hierhin zurückspulen** nimmt die späteren Nachrichten heraus, und **Neuer Chat ab hier** beginnt an dieser Stelle einen neuen Chat. Entfernte Nachrichten kommen in den Papierkorb.\n- **StarkLLM mit Windows Hello sperren.** Standardmäßig aus. Solange StarkLLM gesperrt ist, bleiben Ihre Chats verborgen, und Ihr Handy kann es nicht benutzen.\n- **Fristen als Kalender.** Die Fristen lassen sich als Liste oder als Kalender anzeigen, auf Persisch mit dem persischen Kalender.\n- **Eine Frage vor Geheimnissen.** Wenn eine Nachricht wie ein Passwort, eine PIN, ein Code, eine Kartennummer oder eine IBAN aussieht, fragt StarkLLM, bevor es sie sendet."
  },
  "help": "Neu in 2.10: Sprechen, einen Brief übersetzen, PDF-Formulare, die Scan-Schaltfläche im Posteingang, der temporäre Chat und die Sperre mit Windows Hello. Das Hilfezentrum in der App (F1) erklärt jede dieser Funktionen. Seine Seite „Was ist neu in StarkLLM 2.10“ führt die Änderungen in einfachen Worten auf.",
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
        "v": "StarkLLM listet die Felder eines PDF-Formulars auf und erklärt jedes in einfachen Worten mit „Was trage ich hier ein?“. „Ausfüllen“ schlägt nur vor, was es aus Ihrem Gedächtnis weiß, und sagt, woher es kommt. Steuer-, Ausweis- und Bankkontonummern tippen Sie selbst ein. Was Sie eingetippt haben, bleibt, wenn Sie zu den Feldern zurückgehen. Dann speichern oder drucken Sie das Formular."
      },
      {
        "k": "In einem Chat zurückgehen",
        "v": "„Bis hierhin zurückspulen“ nimmt die späteren Nachrichten aus einem Chat heraus, und „Neuer Chat ab hier“ beginnt an dieser Stelle einen neuen Chat. Entfernte Nachrichten kommen in den Papierkorb und lassen sich zurückholen."
      },
      {
        "k": "Endgültig löschen",
        "v": "Daten, die Sie endgültig löschen, werden in der Datenbank überschrieben und nicht nur als frei markiert. Beim ersten Start nach dem Update wird die Datenbank einmal neu geschrieben, nachdem eine Kopie davon angelegt wurde, und nur, wenn genug freier Speicherplatz vorhanden ist. Das kann ein paar Minuten dauern."
      }
    ],
    "privacy-switch": [
      {
        "k": "Temporärer Chat",
        "v": "Für eine Frage, von der nichts bleiben soll: Ein temporärer Chat wird nicht gespeichert, nicht gemerkt und nicht in der Suche gefunden. Er verschwindet, wenn Sie ihn schließen."
      },
      {
        "k": "Sperren mit Windows Hello",
        "v": "Standardmäßig aus. StarkLLM fragt beim Start und nachdem Sie weg waren nach Windows Hello. Bis dahin bleiben Ihre Chats verborgen, und Ihr Handy kann StarkLLM nicht benutzen. Die Sperre verbirgt StarkLLM; sie verschlüsselt nichts. Wenn sich Windows Hello gar nicht benutzen lässt, öffnet sich StarkLLM auch, nachdem Sie den Computer gesperrt (Windows-Taste + L) und sich wieder bei Windows angemeldet haben."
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
      },
      {
        "k": "Sprechen, wie es Ihnen passt",
        "v": "Halten Sie die Taste oder die Leertaste gedrückt, oder tippen Sie einmal zum Starten und einmal zum Senden. „Senden, wenn ich aufhöre zu sprechen“ und „Vor dem Senden immer bestätigen“ stehen in den Einstellungen zum Sprechen. Sprechen funktioniert mit der Tastatur und mit einem Screenreader."
      },
      {
        "k": "Die Antwort, wie sie geschrieben ist",
        "v": "Sprechen liest dieselbe Antwort wie der Chat, mit jedem Betrag, jedem Datum und jeder Zahl so, wie sie geschrieben sind. Eine IBAN wird in Vierergruppen vorgelesen. Eine lange Antwort hält an einer guten Stelle an, und „Den Rest vorlesen“ macht weiter."
      },
      {
        "k": "Immer eine Computerstimme",
        "v": "Zu Beginn sagt Sprechen, dass es eine KI-Stimme ist, und das Fenster zeigt „Computerstimme“, während es spricht. Wenn das Mikrofon keinen Ton liefert, beendet Sprechen den Beitrag mit einer Meldung. Diese Hinweise lassen sich nicht abschalten."
      }
    ]
  },
  "phone": {
    "h2": "Neu auf dem Handy mit 2.10",
    "items": [
      {
        "icon": "key",
        "title": "Koppeln nur mit Ihrer Erlaubnis",
        "text": "Handy und Computer zeigen dieselben sechs Ziffern, und ein Handy wird erst gekoppelt, nachdem Sie am Computer auf „Erlauben“ gedrückt haben. Der Code am Computer ist größer und steht auf einem weißen Rand, und die Kamera öffnet sich erst, wenn Sie tippen. Wenn die Kamera den Code nicht innerhalb von 10 Sekunden liest, sagt die App, was Sie versuchen können."
      },
      {
        "icon": "calendar",
        "title": "Erinnerungen bei ausgeschaltetem Computer",
        "text": "Das Handy behält die Fristen und Hinweise der nächsten 30 Tage, sodass Erinnerungen auch kommen, wenn der Computer aus ist. Es wird kein Cloud-Konto benutzt."
      },
      {
        "icon": "doc",
        "title": "Der richtige Brief",
        "text": "Eine Frage vom Handy wird aus dem Brief beantwortet, den Sie gerade gesendet oder gezeigt haben, auch wenn Sie einen Brief in einem Chat fotografieren."
      },
      {
        "icon": "home",
        "title": "Klar, wenn keine Verbindung möglich ist",
        "text": "Unterwegs zeigt die App innerhalb von 15 Sekunden „Nicht erreichbar“ und sagt, warum, und sie bemerkt ebenso schnell, wenn der Computer wieder da ist. Wenn der Computer das Handy entfernt hat, sagt die App das. Der Computer erneuert sein Zertifikat, ohne dass Sie neu koppeln müssen."
      },
      {
        "icon": "chat",
        "title": "Ein Dokument in einem Chat",
        "text": "Ein Dokument, das Sie in einem Chat anhängen, geht mit Ihrer nächsten Frage mit, auf Android und auf dem iPhone. Eine auf dem Handy gemachte Meldung zu einer Antwort erscheint innerhalb von etwa 20 Sekunden am Computer."
      },
      {
        "icon": "phone",
        "title": "iPhone: VoiceOver und große Schrift",
        "text": "VoiceOver liest den Monat eines Datums als Wort vor. Bei großer Schrift wachsen Lucy und der Punkt einer Frist mit, und Chat-Titel werden nicht abgeschnitten."
      },
      {
        "icon": "globe",
        "title": "Mehr Sprachen",
        "text": "Die Android-App spricht jetzt auch Russisch, Hindi, Indonesisch und das Portugiesisch Portugals."
      }
    ],
    "pairNote": "Seit 2.10 zeigen Handy und Computer dann dieselben sechs Ziffern. Wenn sie übereinstimmen, drücken Sie am Computer auf „Erlauben“."
  }
};
