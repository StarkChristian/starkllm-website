// StarkLLM 2.8.3 (de): news pill, changelog entry, manual section and feature point, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.3 or newer (src/i18n/release281.ts).
export default {
  "tag": "Neu in 2.8.3",
  "pill": "Verbindungen, die starten, und Werkzeuge, die der Chat wirklich nutzt",
  "title": "Verbindungen, die starten, und Werkzeuge, die der Chat wirklich nutzt",
  "notes": "- **Verbindungen zu Git, Excel, Word, Blender und anderen starten unter Windows.** Windows 11 mit Smart App Control hat ihre Programmdateien blockiert. StarkLLM bringt jetzt ein Python mit, das von seinem Herausgeber signiert ist. Ist eine solche Verbindung bisher nicht gestartet, entfernen Sie sie unter Einstellungen › Verbindungen und fügen Sie sie neu hinzu. Excel und Word fragen jetzt nach dem Ordner, den sie benutzen dürfen: Bitte fügen Sie diese beiden in jedem Fall neu hinzu.\n- **Ihre verbundenen Werkzeuge funktionieren im Chat.** Ein Aufruf der Verbindung „Dateien“ wurde abgeschnitten, wenn der Ordner einen langen Pfad hat („Malformed Tool Call JSON“), oder die Antwort lautete, dass Ihre Dokumente nichts dazu sagen. Beides ist behoben: Der Chat nutzt das Werkzeug und fragt Sie wie bisher vor jedem Aufruf.\n- **Klarere Meldungen.** Blockiert Windows eine Programmdatei einer Verbindung, sagt StarkLLM das jetzt.\n- **Die Sprache Ihrer Frage.** In seltenen Fällen wurde eine längere Frage in einer neuen Sprache in der bisherigen Sprache des Chats beantwortet. Das ist behoben.\n\nJede Verbindung fragt Sie weiterhin, bevor sie etwas liest oder ändert. Die Antworten hängen vom KI-Modell ab: Ein kleines Modell kann ein Werkzeug weiterhin übersehen.\n\nIhre Dokumente, Chats und der Suchindex bleiben, wie sie sind.",
  "manual": {
    "nav": "Neu in 2.8.3",
    "h2": "Neu in 2.8.3",
    "intro": "StarkLLM 2.8.3 repariert unter Windows die Verbindungen zu Programmen wie Git, Excel, Word und Blender, und der Chat nutzt jetzt Ihre verbundenen Werkzeuge. Alles Neue aus 2.8.2 (unten) gehört weiterhin dazu."
  },
  "features": {
    "tools": [
      {
        "k": "Verbundene Werkzeuge im Chat",
        "v": "Fragen Sie nach einer Datei in einem Ordner, den Sie freigegeben haben, und der Chat nutzt dafür die Verbindung. Vor jedem Aufruf fragt er Sie."
      }
    ]
  }
};
