export default {
  meta: {
    title: 'Sobre | StarkLLM',
    description: 'Quem faz o StarkLLM, por que ele existe, como é licenciado e o que vem a seguir.',
  },
  hero: {
    eyebrow: 'Sobre',
    h1: 'Feito para documentos que devem ficar em casa.',
    lede: 'O StarkLLM é um projeto gratuito e de código aberto de Christian Stark, de Aachen, na Alemanha.',
  },
  what: {
    h2: 'O que é o StarkLLM',
    p: [
      'O StarkLLM é um assistente de IA privado, que funciona primeiro no seu próprio computador, para Windows. Ele lê as suas cartas e os seus documentos no seu computador, responde indicando a página em que encontrou a resposta, faz tarefas por você em sites e em uma pasta de projeto, e foi criado para perguntar antes das etapas importantes.',
      'Todos os fluxos principais rodam na sua máquina: os documentos, o índice de pesquisa e os modelos de IA. Nada sai do seu computador, a menos que você ative um recurso online opcional, e Configurações › Privacidade e rede lista todas as conexões.',
    ],
  },
  why: {
    h2: 'Por que ele existe',
    p: [
      'A maioria dos assistentes de IA pede que você envie aquilo sobre o que quer perguntar. Para uma notificação de imposto, uma carta médica ou um contrato, isso é pedir demais. O StarkLLM mostra que respostas úteis, baseadas nos documentos, são possíveis sem que os documentos saiam da sua mesa.',
      'Ele foi criado para quem não pode ou não quer enviar os seus documentos: famílias com papelada, autônomos, estudantes, pesquisadores e pequenos escritórios.',
    ],
  },
  who: {
    h2: 'Quem faz',
    p: 'O StarkLLM é projetado e desenvolvido por Christian Stark.',
    lines: ['Christian Stark', 'Maxstr. 14, 52070 Aachen, Alemanha', 'E-mail: info@starkllm.com'],
    contact: 'Contato',
  },
  open: {
    h2: 'Código aberto',
    p: [
      'O StarkLLM é de código aberto, sob a licença Apache 2.0: gratuito para uso pessoal, de pesquisa e comercial. O código-fonte, as notas de versão e os documentos de privacidade estão no GitHub.',
      'Encontrou um erro ou tem uma ideia? Abra uma issue no GitHub ou escreva um e-mail.',
    ],
    github: 'Código-fonte no GitHub',
    issues: 'Relatar um problema',
  },
  roadmap: {
    h2: 'O que vem a seguir',
    lede: 'Planos para 2026 e 2027, não promessas. Cada etapa só é lançada depois de testada.',
    items: [
      { when: 'Desde a 2.7.0', title: 'Uma linha direta com o seu celular', text: 'Celular e computador tentam primeiro uma conexão direta, com o relay como alternativa. Isso depende das redes e nem sempre é possível. A criptografia continua de ponta a ponta nos dois casos.' },
      { when: 'A seguir', title: 'O aplicativo Android no Google Play', text: 'Do teste fechado ao lançamento público.' },
      { when: 'Mais adiante', title: 'Um ambiente isolado próprio para código', text: '«Executar» em blocos de código Python volta a funcionar sem Docker, dentro de um ambiente isolado do próprio StarkLLM.' },
      { when: 'Contínuo', title: 'Preparado para novos golpes', text: 'Fraudes e ataques a assistentes de IA mudam o tempo todo. Acompanhamos os novos métodos e ampliamos aos poucos as verificações do StarkLLM. Antes de cada versão ser lançada, nós a testamos com uma coleção crescente de ataques de exemplo. Planejado para o futuro: verificar arquivos em busca de conteúdo ativo, como código embutido, e comparar códigos QR de pagamento com a carta impressa. Os planos podem mudar; as notas de versão descrevem o que uma versão realmente contém.' },
      { when: 'Contínuo', title: 'Todas as páginas em todos os idiomas', text: 'Este site em todos os dez idiomas do aplicativo, com capturas de tela do aplicativo em cada idioma.' },
    ],
  },
  related: {
    h2: 'Projeto relacionado',
    text: 'O StarkLLM faz parte de um interesse mais amplo por computação que preserva a privacidade. Para abordagens criptográficas para dados privados, veja homomorphicprivacy.com.',
  },
};
