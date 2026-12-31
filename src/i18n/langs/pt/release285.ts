// StarkLLM 2.8.5 (pt): changelog entry, translated from the release notes of the app (RELEASE_NOTES.md). One repair only, so
// no news pill, manual section or feature point. Nothing shows before the GitHub release is 2.8.5 (src/i18n/release281.ts).
export default {
  "title": "O backup criptografado pode ser salvo manualmente de novo",
  "notes": "- **Salvar manualmente uma cópia criptografada.** No Windows, «Salvar o arquivo de backup…» (Configurações → Backup e restauração) mostrava um erro nas versões anteriores e deixava um arquivo vazio. Agora o StarkLLM grava o arquivo, confere se ele está completo e informa o nome dele. Se não for possível salvar, por exemplo porque o pen drive está cheio, nenhum arquivo vazio ou incompleto permanece, uma cópia anterior com o mesmo nome é mantida e você pode tentar de novo.\n- **Confira as cópias que você já tem.** Se você salvou manualmente uma cópia criptografada com uma versão anterior, veja o tamanho do arquivo. Se ele tiver 0 bytes, está vazio: exclua-o e faça uma cópia nova. «Testar um arquivo de backup», na mesma página, mostra se um arquivo pode ser restaurado.\n\nNada mais mudou. Seus documentos e chats permanecem como estão."
};
