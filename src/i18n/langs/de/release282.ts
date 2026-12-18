// StarkLLM 2.8.2 (de): news pill, changelog entry, manual section and feature points, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.2 or newer (src/i18n/release281.ts).
export default {
  "tag": "Neu in 2.8.2",
  "pill": "Sicherere Web-Aufgaben, richtig berechnete Fristen",
  "title": "Sicherere Web-Aufgaben, richtig berechnete Fristen, eine aufgeräumte Chat-Seite",
  "notes": "- **Web-Aufgaben, die sich an Ihre Worte halten.** Gebucht wird nur der Tag und die Uhrzeit, die Sie genannt haben. Eine Nummer oder ein Name, den Sie nicht angegeben haben, wird nie erfunden und eingetippt. Fehlt etwas, fragt StarkLLM einmal und sagt dann klar, was nicht möglich war. Eine Telefonnummer, die auf keiner Seite stand, wird aus der Antwort entfernt.\n- **Cookies und Anmeldung.** Ihre Wahl für Cookie-Banner gilt für jede Web-Aufgabe. Verlangt eine Seite einen Passkey, öffnet sich während einer Aufgabe nicht mehr das Windows-Fenster.\n- **Fristen aus Ihren Briefen.** Fristen, die ab dem Datum des Briefs, einem Kauf oder einem Vertrag laufen, werden ab diesem Tag gezählt, in allen zehn Sprachen. Der letzte Tag für einen Widerspruch, der letzte Tag für eine Rücksendung und das früheste Ende eines Vertrags werden zuverlässiger genannt.\n- **Gehaltsabrechnungen und Beträge.** Der Nettolohn wird aus der Abrechnung selbst gelesen, und den Unterschied zwischen zwei Monaten rechnet das Programm aus, nicht das KI-Modell.\n- **Betrugsanzeichen.** Ein verdächtiger Brief wird nie als echt bezeichnet, und eine gefälschte Mahnung verdrängt nicht mehr die echte Rechnung. Gewöhnliche Bedingungen von Telefonverträgen auf Arabisch und Türkisch werden nicht mehr beanstandet. Diese Warnungen helfen, können aber nicht jeden Betrug erkennen.\n- **Eine aufgeräumte Chat-Seite.** Die Schalter des Eingabefelds sind jetzt im Menü „+“.\n- **n8n.** Einmal anmelden und verbunden bleiben, auch nach einem Neustart von n8n. Erstellen Sie einen Workflow aus einfachen Schritten oder einer Vorlage, und stellen Sie einen gelöschten wieder her.\n- **Startet die Engine nicht,** bietet die App sofort eine neuere Version an.\n- Viele kleinere Korrekturen. Vor jedem Update wird eine Kopie Ihrer Daten angelegt.\n\nWeiterhin schwierig: Web-Aufgaben auf Seiten, die ein CAPTCHA verlangen oder automatische Besucher sperren, zum Beispiel manche Flugsuchen. StarkLLM sagt dann, dass die Aufgabe nicht fertig wurde.\n\nIhre Dokumente, Chats und Ihr Suchindex bleiben, wie sie sind.\n\n**Ab 2.0.7:** Einstellungen › Über StarkLLM › „Nach Updates suchen“ › „Herunterladen und installieren“.",
  "manual": {
    "nav": "Neu in 2.8.2",
    "h2": "Neu in 2.8.2",
    "intro": "Mit StarkLLM 2.8.2 halten sich Web-Aufgaben an Ihre Worte, Fristen aus Ihren Briefen werden zuverlässiger berechnet und die Chat-Seite ist aufgeräumter. Alles Neue aus 2.8.1 und früheren Versionen (unten) gehört weiterhin dazu."
  },
  "features": {
    "inbox": [
      {
        "k": "Fristen aus Ihren Briefen",
        "v": "Fristen, die ab dem Datum des Briefs, einem Kauf oder einem Vertrag laufen, werden ab diesem Tag gezählt."
      }
    ],
    "web-tasks": [
      {
        "k": "Web-Aufgaben, die sich an Ihre Worte halten",
        "v": "Gebucht wird nur der Tag und die Uhrzeit, die Sie genannt haben, und nichts, was Sie nicht angegeben haben, wird erfunden. Fehlt etwas, fragt StarkLLM einmal und sagt dann klar, was nicht möglich war."
      }
    ],
    "tools": [
      {
        "k": "Bei n8n angemeldet bleiben",
        "v": "Einmal anmelden und verbunden bleiben, auch nach einem Neustart von n8n."
      }
    ]
  }
};
