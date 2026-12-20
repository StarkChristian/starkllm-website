// StarkLLM 2.8.4 (de): news pill, changelog entry, manual section and feature point, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.4 or newer (src/i18n/release281.ts).
export default {
  "tag": "Neu in 2.8.4",
  "pill": "Schnellere Antworten auf kleinen PCs, zuverlässigere Sicherungen",
  "title": "Schnellere Antworten auf kleinen PCs, ein Kündigungstermin zum Nachprüfen, zuverlässigere Sicherungen",
  "notes": "- **Kleine PCs.** Das KI-Modell, das StarkLLM auf einem PC mit wenig Speicher einrichtet, antwortet im Chat jetzt sofort, ohne vorher nachzudenken. Wenn Sie schon `qwen3:4b` nutzen, behalten Sie es, und es schreibt seine Überlegungen nicht mehr vor die Antwort. In unserem Test auf einem PC ohne Grafikkarte dauerten zwei Sätze 7 Sekunden statt mehr als 7 Minuten.\n- **Verträge rechtzeitig kündigen.** Nennt ein Vertrag ein klares Ende und eine klare Kündigungsfrist, rechnet StarkLLM vom Ende aus zurück und zeigt Ende, Frist und letzten Tag für die Kündigung, damit Sie sie prüfen können. Lässt der Vertrag Raum für Zweifel, nennt StarkLLM keinen Tag und verweist auf die Klausel im Vertrag. Die Liste der Fristen zeigt das Vertragsende nicht mehr als letzten Tag für die Kündigung. Die Antworten hängen vom KI-Modell ab und können weiterhin falsch sein: Bitte prüfen Sie eine wichtige Frist im Vertrag.\n- **Sicherung.** Eine Sicherung, die während des Einlesens von Dokumenten entsteht, ist vollständig: StarkLLM kopiert den Suchindex, während nichts in ihn geschrieben wird, und prüft jede Kopie. Gelingt das nicht, sagt es das. Einen beschädigten Suchindex versucht StarkLLM beim nächsten Start zu reparieren. Schlägt das fehl, können Sie trotzdem eine verschlüsselte Sicherung erstellen: Ihre Dokumente, Chats und Einstellungen sind darin, gespeicherte Erinnerungen nicht, und StarkLLM weist Sie darauf hin.\n- **Verschlüsselte Sicherung zurückspielen.** Unter Windows blieb das Zurückspielen einer verschlüsselten Sicherung unvollendet, auch nach einem Neustart. Jetzt wird es beim nächsten Start abgeschlossen. Wartet auf Ihrem PC noch eine Sicherung, schließt diese Version das Zurückspielen beim Öffnen ab: Die Daten der Sicherung treten dann an die Stelle der jetzigen Daten, und diese bleiben als Kopie erhalten, bis Sie sie löschen.\n- **Erster Start ohne Ollama.** „StarkLLM trotzdem öffnen“ zeigte eine Anmeldeseite. Jetzt öffnet es die App.\n- **Sicherungen, die Sie schon haben.** Bewahren Sie ältere .zip-Sicherungen so vertraulich auf wie Ihre Dokumente, oder erstellen Sie mit dieser Version eine neue Sicherung und löschen Sie die alten.\n- Sicherung auf einem neuen PC zurückspielen: Schließen Sie StarkLLM danach ganz und öffnen Sie es neu. Bis dahin zeigt es möglicherweise die Anmeldeseite.\n\nIhre Dokumente und Chats bleiben, wie sie sind.",
  "manual": {
    "nav": "Neu in 2.8.4",
    "h2": "Neu in 2.8.4",
    "intro": "Mit StarkLLM 2.8.4 antworten PCs mit wenig Speicher sofort, der letzte Tag für eine Kündigung wird vom Vertragsende zurückgerechnet und so gezeigt, dass Sie ihn prüfen können, und Sicherungen werden genauer geprüft. Alles Neue aus 2.8.3 (unten) gehört weiterhin dazu."
  },
  "features": {
    "inbox": [
      {
        "k": "Letzter Tag für die Kündigung",
        "v": "Nennt ein Vertrag ein klares Ende und eine klare Kündigungsfrist, rechnet StarkLLM vom Ende aus zurück und zeigt Ende, Frist und letzten Tag, damit Sie sie prüfen können. Lässt der Vertrag Raum für Zweifel, nennt es keinen Tag und verweist auf die Klausel. Bitte prüfen Sie eine wichtige Frist im Vertrag."
      }
    ]
  }
};
