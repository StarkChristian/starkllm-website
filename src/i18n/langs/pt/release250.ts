// StarkLLM 2.5.0 (pt): the section for the home, product and download pages, translated from the English text of src/i18n/release250.ts
// (type Rel). Português neutro, tratamento «você»; nomes de funções como no aplicativo.
export default {
  heroText: {
    h1: ['Seus documentos ficam', 'no seu computador.', 'O trabalho é feito.'],
    lede: 'O StarkLLM lê as suas cartas e documentos no seu PC com Windows, encontra neles os prazos e os valores e responde às suas perguntas indicando a página de onde vem cada resposta. Agora ele também faz tarefas para você, em sites e em uma pasta de projeto, e foi feito para perguntar antes das etapas importantes. Os modelos de IA rodam no seu computador por meio do Ollama.',
  },
  hero: {
    news: 'Tarefas e mais: tarefas na web, ajuda com código, o seu telefone',
    chips: ['Roda no seu PC com Windows', 'Feito para perguntar antes de agir', 'Sem ferramentas de análise', 'Grátis · Apache 2.0'],
  },
  news: {
    tag: 'Tarefas e mais',
    h2: 'O StarkLLM agora faz tarefas para você.',
    lede: 'Em sites, em uma pasta de projeto e a partir do seu telefone. Você vê cada etapa, e o StarkLLM foi feito para perguntar antes das etapas importantes. Seus documentos e o modelo de IA ficam no seu computador.',
    items: [
      { icon: 'web', title: 'Tarefas na web em uma janela de navegador própria', text: 'O StarkLLM abre uma janela de navegador própria e trabalha em sites, por exemplo para encontrar o voo mais barato de um dia. Você vê cada etapa. Ele foi feito para perguntar antes das etapas importantes; isso não é uma garantia, então acompanhe a tarefa e use «Parar». Ele foi feito para deixar com você os logins, os pagamentos e as verificações «você é um robô?». Uma tarefa pode ser repetida todo dia ou toda semana.' },
      { icon: 'terminal', title: 'Ajuda com código em uma pasta de projeto', text: 'Escolha uma pasta com «Terminal»: o StarkLLM lê e altera arquivos ali e executa comandos do PowerShell. Cada alteração é mostrada primeiro, cada comando que pode mudar algo só é executado depois do seu sim, e «Desfazer as alterações de arquivos» devolve os arquivos ao estado anterior.' },
      { icon: 'image', title: 'Perguntas sobre uma imagem', text: 'Cole uma captura de tela ou escolha uma foto, e um modelo de visão no seu computador responde. A imagem é reduzida, os dados ocultos dela (local, câmera) são removidos e ela não é guardada.' },
      { icon: 'audio', title: 'Gravações viram documentos', text: 'Reuniões, aulas e notas de voz são transcritas no seu computador, com os horários, pelo Whisper large-v3-turbo (baixado uma vez, cerca de 1,6 GB). Depois você pergunta sobre elas como sobre qualquer documento.' },
      { icon: 'compare', title: 'Dois modelos lado a lado', text: '«Comparar modelos» faz a mesma pergunta a um segundo modelo local. Você fica com a melhor resposta.' },
      { icon: 'export', title: 'Word e PDF, com fontes', text: 'Salve um chat inteiro ou uma única resposta como documento do Word ou PDF, com as fontes em que ela se baseia.' },
      { icon: 'plug', title: 'Seus próprios servidores de ferramentas (MCP)', text: 'Em Configurações › Ferramentas locais, você pode adicionar servidores MCP que rodam no seu computador. Cada ferramenta fica desativada até você ativá-la. Cada chamada espera o seu sim no chat, a menos que você tenha permitido uma ferramenta de leitura sem perguntar até o StarkLLM ser fechado; ferramentas que alteram, executam, enviam ou excluem algo perguntam sempre.' },
      { icon: 'phone', title: 'Seu telefone Android', badge: 'Prévia', text: 'Pareie o aplicativo StarkLLM para Android com um código QR e depois pergunte sobre os seus documentos, envie fotos de cartas e veja os seus prazos. Em casa, pela rede da sua casa; fora de casa, só se você permitir para esse telefone, diretamente ou pelo relay do StarkLLM. Sempre criptografado do telefone até o seu computador. Para cada telefone você escolhe: só perguntar, também enviar documentos ou também gerenciar este computador.' },
      { icon: 'search', title: 'Busca na web com mecanismos de reserva', text: 'Quando você ativa a busca na web, a sua pergunta vai para o DuckDuckGo. Só se ele não responder, o StarkLLM pergunta ao Startpage, depois ao Mojeek e, como último recurso, à busca pública da Wikipédia: um de cada vez, nunca vários ao mesmo tempo.' },
    ],
    note: 'As tarefas na web e o terminal funcionam melhor com um modelo local de 14B ou mais (por exemplo qwen3:14b); modelos pequenos de 7B param com segurança, mas concluem poucas tarefas.',
    more: 'Como funcionam as novidades',
  },
  product: {
    tasks: {
      tag: 'Tarefas na web · Terminal',
      h2: 'Tarefas que ele faz para você',
      lede: 'O StarkLLM agora pode agir, não só responder. Ele mostra o que está prestes a fazer e foi feito para perguntar antes das etapas importantes.',
      web: {
        h3: 'Tarefas na web',
        items: [
          { k: 'Uma janela de navegador própria', v: 'Inicie uma «Tarefa na web» no chat. O StarkLLM abre uma janela de navegador separada, e você vê cada etapa. Com «Assumir o controle», você mesmo trabalha na janela e depois a devolve.' },
          { k: 'Feito para perguntar primeiro', v: 'O StarkLLM foi feito para perguntar antes das etapas importantes. Isso não é uma garantia: acompanhe a tarefa e use «Parar». Ele também foi feito para perguntar antes de abrir sites sensíveis e para manter fechados os sites adultos.' },
          { k: 'Algumas etapas são para você', v: 'O StarkLLM foi feito para deixar com você os logins, os pagamentos e as verificações «você é um robô?».' },
          { k: 'De novo amanhã', v: 'Salve a página no espaço de trabalho, guarde a tarefa para depois ou repita-a todo dia ou toda semana. Uma tarefa repetida só olha, e uma notificação avisa quando a resposta mudou.' },
        ],
      },
      terminal: {
        h3: 'Terminal: ajuda com código',
        items: [
          { k: 'Uma pasta de projeto', v: 'Escolha uma pasta com «Terminal». O StarkLLM lê e altera arquivos ali e executa comandos do PowerShell. Ele nunca sai dessa pasta e nunca lê chaves nem arquivos .env.' },
          { k: 'O seu sim para cada etapa', v: 'Cada alteração é mostrada primeiro, e cada comando que pode mudar algo só é executado depois do seu sim. Comandos que alteram o Windows ou a segurança dele são recusados.' },
          { k: 'Desfazer', v: '«Desfazer as alterações de arquivos» devolve os arquivos ao estado em que estavam.' },
        ],
      },
      note: 'As tarefas na web e o terminal funcionam melhor com um modelo local de 14B ou mais (por exemplo qwen3:14b); modelos pequenos de 7B param com segurança, mas concluem poucas tarefas.',
    },
    more: { tag: 'Também incluído', h2: 'Mais formas de trabalhar com os seus arquivos', icons: ['image', 'audio', 'compare', 'export', 'plug', 'search'] },
    phone: {
      tag: 'Android · prévia',
      h2: 'O seu telefone se junta',
      lede: 'O aplicativo StarkLLM para Android trabalha junto com o seu computador. Os documentos e o modelo de IA ficam no computador; o telefone pergunta, envia fotos de cartas e mostra os seus prazos. O aplicativo para Android é uma prévia, e o aplicativo para iPhone chega em breve. Em casa, ele se conecta pela rede da sua casa; fora de casa, só se você permitir para esse telefone.',
      items: [
        { k: 'Pareado com um código QR', v: 'Configurações › Telefone mostra um código QR. Um telefone só chega ao seu computador depois de ser pareado e continua pareado até você removê-lo, ou até a conta do StarkLLM no computador que o pareou sair da sessão ou trocar a senha. O pareamento só funciona em casa, nunca pelo relay.' },
        { k: 'Em casa: direto e criptografado', v: 'Em casa, o telefone se conecta pela rede da sua casa. A conexão é criptografada, e o telefone só aceita o certificado próprio do seu computador, fixado no pareamento, de modo que nenhum outro dispositivo do seu Wi-Fi pode se passar pelo seu computador.' },
        { k: 'Fora de casa: só se você permitir', v: 'Em Configurações › Telefone, você pode ativar «Também fora de casa (diretamente ou pelo relay)» para cada telefone. Esse telefone pode então chegar ao seu computador a partir de qualquer rede: primeiro se tenta uma conexão direta criptografada, e o relay do StarkLLM (relay.starkllm.com) é a alternativa. Vem desativado por padrão. O telefone então mostra «Conectado · fora de casa · direto» ou «Conectado · fora de casa · pelo relay».' },
        { k: 'O que o relay vê', v: 'A criptografia vai do telefone até o seu computador com o mesmo certificado de quando está em casa, então o relay só repassa bytes criptografados: nenhuma pergunta, resposta, documento, token de dispositivo ou conta. Ele não guarda nem registra conteúdo. Ele vê para qual computador é uma conexão, quando, quantos dados passam e os endereços IP do telefone e do computador (usados só contra abuso, não guardados), e guarda para cada computador um ID aleatório e um hash de um segredo.' },
        { k: 'Sem busca na web, sem modelos na nuvem', v: 'Uma pergunta feita pelo telefone é respondida no seu computador: sem busca na web e sem modelos na nuvem, também fora de casa. Os níveis «Sem conexão» e «Confidencial» no computador encerram o vínculo e a conexão com o relay.' },
        { k: 'Várias contas em um computador', v: 'Cada telefone pertence à conta do StarkLLM que mostrou o código QR dele.' },
      ],
      levelsH: 'Para cada telefone, você escolhe o que ele pode fazer',
      levels: [
        { k: 'Só perguntar', v: 'Lê espaços de trabalho, chats, a caixa de entrada e os prazos, e faz perguntas. Não envia documentos nem altera prazos.' },
        { k: 'Perguntar, enviar e organizar', v: 'Também envia fotos e documentos, marca prazos como concluídos e pode excluir chats.' },
        { k: 'Perguntar, enviar e gerenciar este PC', v: 'Também inicia uma cópia de segurança e pode colocar o StarkLLM no nível «Sem conexão». O telefone pede antes a sua impressão digital.' },
      ],
      note: 'O aplicativo para Android é uma prévia. Fora de casa, primeiro se tenta uma conexão direta criptografada e o relay é a alternativa; uma conexão direta depende das redes e nem sempre é possível. Fora de casa, o computador precisa estar ligado e o StarkLLM em execução. O relay permite até 16 conexões de telefone ao mesmo tempo e 200 MB por minuto para cada computador, e encerra uma conexão após 6 minutos sem nenhum tráfego.',
    },
  },
  privacy: {
    h2: 'Uma privacidade que você pode conferir',
    lede: 'O StarkLLM foi feito para que os seus documentos nunca precisem de uma nuvem. O que se conecta à internet quem decide é você, e você pode ver isso.',
    items: [
      { title: 'Os documentos e o modelo ficam no seu computador', text: 'Seus documentos, chats e o índice de busca ficam no seu próprio disco, e os modelos de linguagem rodam na sua própria CPU ou GPU por meio do Ollama. O aplicativo do telefone fala com o seu computador; fora de casa, só se você permitir, diretamente ou pelo relay do StarkLLM, que apenas repassa dados criptografados e não consegue lê-los.' },
      { title: 'Sem ferramentas de análise', text: 'O aplicativo para Windows não tem nenhum SDK de análise. Este site também não usa ferramentas de análise nem cookies; veja a política de privacidade.' },
      { title: 'Cada conexão, em uma lista', text: 'A busca na web, as tarefas na web, os provedores de modelos na nuvem, as importações da web (páginas da web, YouTube, GitHub), os preços de mercado, o telefone fora de casa (relay) e a verificação de atualizações só funcionam quando você os ativa ou inicia. Configurações › Privacidade e rede lista cada conexão que o StarkLLM faz; os comandos que você permite no Terminal e os servidores de ferramentas que você adiciona rodam como programas seus e não aparecem na lista. O chat mostra quando uma pergunta sai do seu computador.' },
      { title: 'Interruptor «Totalmente sem internet»', text: 'Um único interruptor deixa o StarkLLM totalmente sem internet: todo recurso online é recusado e o vínculo com o seu telefone é encerrado. Seus documentos, a caixa de entrada e os modelos locais continuam funcionando.' },
    ],
  },
};
