// StarkLLM 2.8.1 (pt): news pill, changelog entry, manual section, help note and feature points, translated from the
// release notes of the app (PR 505, RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.1 or newer
// (src/i18n/release281.ts), so an early merge is harmless.
export default {
  "tag": "Novidade na 2.8.1",
  "pill": "Ajuda integrada e chats longos que lembram",
  "title": "Ajuda integrada, chats longos com melhor memória, respostas mais claras dos seus documentos",
  "notes": "- **Ajuda integrada.** Um breve tour guiado na primeira inicialização e uma central de ajuda dentro do aplicativo. A Lucy responde perguntas sobre o StarkLLM com base na ajuda que está neste PC. Há também um formulário para pedidos de suporte e sugestões; suas mensagens ficam guardadas por 90 dias.\n- **Chats longos lembram mais.** Um resumo atualizado continuamente guarda os fatos do início. Um indicador mostra o quanto a conversa está cheia, e em Configurações › Chat você escolhe o tamanho. Uma mensagem fixada permanece palavra por palavra, e um documento fixado é citado em cada resposta.\n- **Respostas melhores dos seus documentos.** Um espaço de trabalho pequeno é lido por inteiro. Nos maiores, são usados os melhores trechos de cada documento, o triplo de antes em PCs com memória suficiente. A pesquisa agora encontra com mais confiabilidade cartas e holerites digitalizados.\n- **Datas e dias da semana corretos.** O StarkLLM calcula por conta própria o dia da semana de uma data, em vez de deixar o modelo de IA contar. Se uma resposta indicar um prazo ou um dia da semana errado, o StarkLLM acrescenta uma linha com o dado correto.\n- **Respostas limpas.** O raciocínio interno do modelo não aparece mais no meio de uma resposta.\n- **Sem esperas em silêncio.** Enquanto um modelo é carregado, o aplicativo avisa. Se ele não responder em três minutos, tenta mais uma vez e depois mostra uma mensagem clara.\n- **Mais sinais de fraude.** Os golpes comuns em e-mails e mensagens de texto, como um «cartão bloqueado» para o qual você deve ter à mão o PIN ou um código de confirmação, agora recebem um aviso claro. O mesmo vale para SMS colados com um link escrito sem «http». Se, diante de uma carta ou SMS suspeito, você perguntar «Devo pagar isto?», o aviso vem antes da resposta, e nele o número da conta e o nome do beneficiário do golpista não são repetidos. Esses avisos ajudam, mas não conseguem detectar todas as fraudes.\n- **n8n pelo chat.** O StarkLLM pode listar, explicar, criar, alterar e testar os seus fluxos de trabalho do n8n pelo acesso MCP do próprio n8n. Ele pergunta antes de ativar ou excluir um fluxo de trabalho e guarda uma cópia de segurança antes de cada alteração. Os erros são mostrados no idioma do aplicativo. O n8n é um programa à parte; o StarkLLM não o inclui.\n- **Tarefas na web que você pode conferir.** Uma tarefa na web anota o que encontra e só diz «concluído» com provas.\n- **Noite de rabiscos** é o novo visual padrão para quem nunca escolheu um tema.\n- **Atualizações mais seguras.** Cada erro de atualização é mostrado, e o mecanismo só inicia quando todos os seus arquivos estão completos. Antes de cada atualização é feita uma cópia dos seus dados.\n- Muitas correções menores.\n\nSeus documentos, chats e o índice de pesquisa permanecem como estão.\n\n**A partir da 2.0.7 ou posterior:** Configurações › Sobre o StarkLLM › «Verificar atualizações» › «Baixar e instalar».",
  "manual": {
    "nav": "Novidades da 2.8.1",
    "h2": "Novidades da 2.8.1",
    "intro": "O StarkLLM 2.8.1 traz a ajuda para dentro do aplicativo, chats longos que lembram mais, respostas mais claras dos seus documentos e uma verificação melhor das mensagens fraudulentas. Tudo o que é novo na 2.8.0 e em versões anteriores (mais abaixo) continua fazendo parte do aplicativo."
  },
  "help": "Desde a 2.8.1, o aplicativo traz a sua própria ajuda: um breve tour guiado na primeira inicialização, uma central de ajuda (F1), a Lucy, que responde perguntas sobre o StarkLLM com base na ajuda que está no seu computador, e um formulário para pedidos de suporte e sugestões.",
  "features": {
    "documents": [
      {
        "k": "Chats longos",
        "v": "Um resumo atualizado continuamente guarda os fatos do início, e um indicador mostra o quanto a conversa está cheia. O tamanho é escolhido em Configurações › Chat. Uma mensagem fixada permanece palavra por palavra."
      },
      {
        "k": "Respostas melhores dos documentos",
        "v": "Um espaço de trabalho pequeno é lido por inteiro. Nos maiores, são usados os melhores trechos de cada documento."
      },
      {
        "k": "Datas corretas",
        "v": "Se uma resposta indicar um prazo ou um dia da semana errado, o StarkLLM acrescenta uma linha com o dado correto."
      }
    ],
    "scans": [
      {
        "k": "Cartas digitalizadas",
        "v": "A pesquisa agora encontra com mais confiabilidade cartas e holerites digitalizados."
      }
    ],
    "safety": [
      {
        "k": "Cartas e SMS suspeitos",
        "v": "Se você perguntar «Devo pagar isto?», o aviso de fraude vem antes da resposta, e o número da conta e o nome do beneficiário não são repetidos. Os avisos ajudam, mas não conseguem detectar todas as fraudes."
      }
    ],
    "tools": [
      {
        "k": "n8n pelo chat",
        "v": "Com o seu próprio n8n, o StarkLLM pode listar, explicar, criar, alterar e testar os seus fluxos de trabalho pelo acesso MCP do n8n. Ele pergunta antes de ativar ou excluir um fluxo de trabalho e guarda uma cópia de segurança antes de cada alteração. O n8n é um programa à parte; o StarkLLM não o inclui."
      }
    ],
    "themes": [
      {
        "k": "Noite de rabiscos como padrão",
        "v": "Quem nunca escolheu um tema vê o StarkLLM em Noite de rabiscos."
      }
    ]
  }
};
