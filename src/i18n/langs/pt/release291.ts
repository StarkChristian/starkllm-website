// StarkLLM 2.9.1 (pt): changelog entry, translated from the release notes of the app (RELEASE_NOTES.md). Small fixes only, so
// no news pill, manual section or feature point. Nothing shows before the GitHub release is 2.9.1 (src/i18n/release281.ts).
export default {
  "title": "Pagar e entrar na conta são sempre passos seus nas tarefas na web",
  "notes": "- **Pagamentos, compras, transferências de dinheiro e entrada na conta.** Em uma tarefa na web, o StarkLLM não faz esses passos por você, nem depois de um sim. Quando tem certeza, a tarefa para antes do passo, e a resposta diz qual passo fica com você. Quando não tem certeza, ele pergunta primeiro: a pergunta diz que o clique pode pagar, comprar ou entrar na conta, e com “Não permitir” o passo fica com você. Antes de reservar, enviar ou excluir, o StarkLLM continua perguntando, como até agora.\n- **Tarefas na web agendadas.** Quando uma tarefa agendada é interrompida antes de um desses passos, a lista de tarefas agendadas mostra isso.\n- **Respostas marcadas.** Corrigida a forma como são marcadas as respostas dos seus documentos e da pesquisa na web.\n\nSeus documentos e conversas permanecem como estão."
};
