// StarkLLM 2.8.5 (it): changelog entry, translated from the release notes of the app (RELEASE_NOTES.md). One repair only, so
// no news pill, manual section or feature point. Nothing shows before the GitHub release is 2.8.5 (src/i18n/release281.ts).
export default {
  "title": "Il backup cifrato si può di nuovo salvare a mano",
  "notes": "- **Salvare a mano un backup cifrato.** Su Windows «Salva il file di backup…» (Impostazioni → Backup e ripristino) nelle versioni precedenti mostrava un errore e lasciava un file vuoto. Ora StarkLLM scrive da sé il file, controlla che sia completo e Le dice come si chiama. Se il salvataggio non riesce, per esempio perché la chiavetta USB è piena, non resta alcun file vuoto o incompleto, un backup precedente con lo stesso nome viene conservato e Lei può riprovare.\n- **Controlli i backup che ha già.** Se ha salvato a mano un backup cifrato con una versione precedente, guardi le dimensioni del file. Se è di 0 byte, è vuoto: lo elimini e crei un nuovo backup. «Verifica un file di backup», nella stessa pagina, mostra se un file si può ripristinare.\n\nNon è cambiato nient'altro. I Suoi documenti e le Sue chat restano come sono."
};
