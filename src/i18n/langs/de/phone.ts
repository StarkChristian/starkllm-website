export default {
  meta: {
    title: 'Handy: StarkLLM für Android | StarkLLM',
    description: 'Die StarkLLM-App für Android fragt Ihren Computer zu Ihren Dokumenten, sendet Fotos von Briefen und zeigt Ihre Fristen. Zu Hause direkt, unterwegs nur, wenn Sie es erlauben, verschlüsselt vom Handy bis zu Ihrem Computer.',
  },
  hero: {
    eyebrow: 'Android · Vorschau',
    h1: 'Ihr Handy fragt. Ihr Computer antwortet.',
    lede: 'Die StarkLLM-App für Android arbeitet mit Ihrem Computer zusammen. Die Dokumente, der Index und das KI-Modell bleiben auf dem Computer; das Handy fragt, sendet Fotos von Briefen und zeigt Ihre Fristen.',
  },
  does: {
    h2: 'Was das Handy kann',
    items: [
      { icon: 'chat', title: 'Fragen zu Ihren Dokumenten stellen', text: 'Arbeitsbereiche und Chats Ihres Computers, Antworten, die nach und nach erscheinen, die genutzten Dokumente werden darunter angezeigt, und der Hinweis auf Zitate, die nicht in Ihren Dokumenten stehen.' },
      { icon: 'camera', title: 'Briefe senden', text: 'Fotografieren Sie einen Brief oder teilen Sie ein PDF aus einer anderen App. Ihr Computer liest ihn, auch Text in Fotos. Fotos werden nach dem Senden auf dem Handy gelöscht.' },
      { icon: 'calendar', title: 'Fristen', text: 'Überfällig, heute, diese Woche, später. „Erledigt“ markiert eine Frist auf dem Computer; ein Widget auf dem Startbildschirm zeigt die nächsten drei.' },
      { icon: 'mic', title: 'Diktieren', text: 'Halten Sie die Mikrofontaste und sprechen Sie. Die Spracherkennung auf Ihrem Computer schreibt mit, kein Online-Dienst.' },
      { icon: 'pc', title: 'Dieser PC', text: 'Verbindung, Version, KI-Modell, Sicherung und Schutz auf einen Blick. Mit der höchsten Berechtigung (3/3): Sicherung starten oder StarkLLM auf „Offline“ stellen, bestätigt mit Ihrem Fingerabdruck.' },
      { icon: 'lock', title: 'App-Sperre', text: 'Fingerabdruck beim Öffnen der App. Solange sie an ist, keine Screenshots und keine Vorschau in den zuletzt verwendeten Apps.' },
    ],
  },
  pair: {
    h2: 'In drei Schritten gekoppelt, zu Hause',
    steps: [
      { t: 'Einschalten', v: 'Öffnen Sie am Computer Einstellungen › Telefon (so heißt das Handy in der App) und schalten Sie die Handy-Verbindung ein. Standardmäßig ist sie aus.' },
      { t: 'QR-Code zeigen', v: 'Der Code gilt 5 Minuten und funktioniert einmal.' },
      { t: 'Mit der App scannen', v: 'Das Handy merkt sich das Zertifikat des Computers und spricht von da an nur mit diesem Computer.' },
    ],
    note: 'Ein Handy lässt sich mit mehreren Computern koppeln, und Einstellungen › Telefon am Computer listet jedes Handy mit „Entfernen“.',
  },
  connects: { h2: 'So verbindet es sich', levelsH: 'Je Handy wählen Sie, was es darf' },
  relay: {
    h2: 'Was das Relay sieht und was nicht',
    lede: 'Unterwegs treffen sich Handy und Computer beim StarkLLM-Relay. Zuerst wird eine direkte Verbindung versucht, das Relay ist die Rückfallebene. Die Verschlüsselung reicht in jedem Fall vom Handy bis zu Ihrem Computer, das Relay leitet also nur verschlüsselte Daten weiter.',
    cols: ['Das Relay sieht', 'Das Relay sieht nie', 'Das Relay bewahrt auf'],
    sees: ['Für welchen Computer eine Verbindung ist (eine zufällige Kennung)', 'Wann eine Verbindung entsteht', 'Wie viele Daten fließen', 'Die IP-Adressen von Handy und Computer (nur gegen Missbrauch genutzt, nicht gespeichert)'],
    never: ['Ihre Fragen und Antworten', 'Ihre Dokumente und Fotos', 'Den Zugangsschlüssel des Handys oder Ihr Konto'],
    keeps: ['Eine zufällige Kennung je Computer', 'Einen Hash des Geheimnisses des Computers', 'Keine Inhalte und keine Inhaltsprotokolle'],
  },
  limits: {
    h2: 'Gut zu wissen',
    items: [
      'Die App ist eine Vorschau. Die iPhone-App erscheint in Kürze.',
      'Der Zugriff von unterwegs funktioniert nur, solange der Computer an ist, StarkLLM läuft und der Privatsphäre-Schalter auf „Verbunden“ steht.',
      'Unterwegs wird zuerst eine direkte verschlüsselte Verbindung versucht, das Relay ist die Rückfallebene. Eine direkte Verbindung hängt von den Netzen ab und ist nicht immer möglich.',
      'Eine Frage vom Handy wird auf Ihrem Computer ohne Websuche und ohne Cloud-Modelle beantwortet, auch unterwegs.',
      'Android 10 oder neuer. Die App hat keine Analyse und keinen Absturzbericht-Dienst und nutzt nicht die Hintergrunddienste von Google (Google-Play-Dienste).',
    ],
  },
  play: { h2: 'So erhalten Sie die Android-App', text: 'Die Android-App ist bei Google Play in einer Testphase. Senden Sie Ihre E-Mail-Adresse an info@starkllm.com, dann erhalten Sie den Link.' },
  shots: { pc: '12-settings-phone', phone: 'phone-01-chat' },
};
