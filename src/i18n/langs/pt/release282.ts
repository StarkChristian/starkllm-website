// StarkLLM 2.8.2 (pt): news pill, changelog entry, manual section and feature points, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.2 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novidade na 2.8.2",
  "pill": "Tarefas na web mais seguras, prazos contados corretamente",
  "title": "Tarefas na web mais seguras, prazos contados corretamente, uma página de chat mais organizada",
  "notes": "- **Tarefas na web que seguem as suas palavras.** O StarkLLM compara o dia e a hora com o que você disse antes de reservar e não digita um número nem um nome que você não informou. Quando falta algo, ele pergunta uma vez e depois diz com clareza o que não conseguiu fazer. Um número de telefone que nenhuma página mostrou é retirado da resposta.\n- **Cookies e login.** A sua escolha para avisos de cookies vale para todas as tarefas na web. Uma página que pede uma passkey não abre mais a caixa de diálogo do Windows durante uma tarefa.\n- **O modo de privacidade também encerra o que está em andamento.** Offline e Confidencial agora interrompem na hora os downloads e as respostas online em andamento. Duas exceções: uma pesquisa na web que já está em andamento pode levar mais alguns segundos e, com Docker, o download do próprio mecanismo que já começou segue até o fim.\n- **Prazos das suas cartas.** Períodos que correm a partir da data da carta, de uma compra ou de um contrato são contados a partir desse dia, nos dez idiomas. O último dia para contestar, o último dia para devolver algo e o término mais próximo de um contrato são indicados com mais confiabilidade.\n- **Holerites e valores.** O salário líquido é lido do próprio holerite, e a diferença entre dois meses é calculada pelo programa, e não pelo modelo de IA.\n- **Sinais de fraude.** Uma carta com sinais de fraude não é mais chamada de legítima, e um aviso de cobrança falso não substitui mais a fatura verdadeira. Cláusulas comuns de contratos de telefonia em árabe e turco não são mais sinalizadas. Esses avisos ajudam, mas não conseguem detectar todas as fraudes.\n- **Uma página de chat mais organizada.** Os interruptores da caixa de mensagem ficam no menu «+».\n- **n8n.** Faça login uma vez e continue conectado, também depois de o n8n reiniciar. Crie um fluxo de trabalho a partir de etapas simples ou de um modelo e restaure um fluxo excluído.\n- **Quando o mecanismo não inicia,** o aplicativo oferece na hora uma versão mais nova, se você permitir a verificação de atualizações. O mecanismo agora também inicia em um PC sem o runtime do Visual C++ da Microsoft.\n- Muitas correções menores. Uma cópia dos seus dados é feita antes de cada atualização feita de dentro do aplicativo.\n\nAinda é difícil: tarefas na web em sites que pedem um CAPTCHA ou bloqueiam visitantes automáticos, por exemplo algumas buscas de voos. O StarkLLM então diz que não concluiu. Além disso, as conexões com Git, Blender, Word e Excel podem não iniciar em alguns PCs. Estamos trabalhando em uma correção.\n\nSeus documentos, chats e o índice de pesquisa permanecem como estão.\n\n**A partir da 2.0.7 ou posterior:** Configurações › Sobre o StarkLLM › «Verificar atualizações» › «Baixar e instalar».",
  "manual": {
    "nav": "Novidades da 2.8.2",
    "h2": "Novidades da 2.8.2",
    "intro": "O StarkLLM 2.8.2 faz as tarefas na web seguirem as suas palavras, conta com mais confiabilidade os prazos das suas cartas e organiza a página de chat. Tudo o que é novo na 2.8.1 e em versões anteriores (mais abaixo) continua fazendo parte do aplicativo."
  },
  "features": {
    "inbox": [
      {
        "k": "Prazos das suas cartas",
        "v": "Períodos que correm a partir da data da carta, de uma compra ou de um contrato são contados a partir desse dia."
      }
    ],
    "web-tasks": [
      {
        "k": "Tarefas na web que seguem as suas palavras",
        "v": "O StarkLLM compara o dia e a hora com o que você disse antes de reservar e não digita um número nem um nome que você não informou. Se faltar algo, ele pergunta uma vez e depois diz com clareza o que não conseguiu fazer."
      }
    ],
    "tools": [
      {
        "k": "Continue conectado ao n8n",
        "v": "Faça login uma vez e continue conectado, também depois de o n8n reiniciar."
      }
    ]
  }
};
