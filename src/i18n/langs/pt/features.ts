export default {
  meta: {
    title: 'Recursos | StarkLLM',
    description: 'Tudo o que o StarkLLM faz no seu PC com Windows, e onde ele para: documentos com fontes, caixa de entrada para cartas, livros inteiros, digitalizações, imagens, gravações, pesquisa na web, tarefas na web, terminal, ferramentas e mais.',
  },
  hero: {
    eyebrow: 'Recursos',
    h1: 'Tudo o que ele faz, e onde ele para.',
    lede: 'Cada recurso roda no seu computador, a menos que a sua seção diga o contrário. Cada seção também diz o que ele não consegue fazer.',
  },
  sections: [
    {
      id: 'documents', icon: 'doc', tag: 'Documentos', shot: '03-chat-sources',
      h2: 'Respostas com a página de onde vêm',
      lede: 'Adicione PDFs, arquivos do Word e do PowerPoint, e-books, planilhas e textos. O StarkLLM os divide em seções que combinam entre si, pesquisa por palavras e por significado, e responde a partir dos trechos que encontrou.',
      points: [
        { k: 'Fontes abaixo de cada resposta', v: 'Cada resposta lista as suas fontes com o nome do arquivo e a página ou seção. Clique em uma para ler os trechos literalmente e abrir o documento naquela página.' },
        { k: 'Citações sinalizadas', v: 'As fontes listam apenas os documentos que uma resposta usou, e uma citação que não está nos seus documentos é sinalizada abaixo da resposta.' },
        { k: 'Muitos formatos', v: 'PDF, Word (DOCX, com tabelas), Excel, PowerPoint (slide a slide, com as notas do apresentador), EPUB, TXT, Markdown, CSV, JSON, XML, HTML e imagens, com até 100 MB por arquivo.' },
        { k: 'Perguntar sobre isto', v: 'Selecione um texto em uma resposta ou em um documento e escolha «Perguntar sobre isto». Um pequeno painel ao lado do chat responde, e o chat continua sem ser interrompido.' },
      ],
      limits: 'As respostas vêm de um modelo local e podem estar erradas: confira a fonte em tudo o que for importante. E-books com proteção contra cópia (DRM) são recusados.',
    },
    {
      id: 'privacy-switch', icon: 'offline', tag: 'Interruptor de privacidade',
      h2: 'Um interruptor, três níveis',
      lede: 'Um interruptor na barra superior de cada página define o quanto o StarkLLM é privado.',
      points: [
        { k: 'Conectado', v: 'Os recursos online que você ativou funcionam, e Configurações › Privacidade e rede lista todas as conexões.' },
        { k: 'Sem conexão', v: 'Nada vai para a internet: sem pesquisa na web, tarefas na web, atualizações, downloads, modelos na nuvem, servidores de ferramentas ou conexão com o telefone. Os documentos, a caixa de entrada e os modelos locais continuam funcionando.' },
        { k: 'Confidencial', v: 'Como Sem conexão, e o StarkLLM também não inicia nenhuma tarefa em uma pasta de projeto e não copia nada para a área de transferência.' },
      ],
      limits: 'Um nível mais privado vale na hora; um menos privado pergunta antes. Programas que você mesmo executa não são cobertos.',
    },
    {
      id: 'inbox', icon: 'inbox', tag: 'Caixa de entrada · Prazos', shot: '02-inbox',
      h2: 'Cada carta, lida e organizada',
      lede: 'Adicione uma carta como PDF, digitalização ou foto do seu telefone. O StarkLLM a lê no seu computador e sugere o que fazer em seguida. Ele nunca renomeia, move nem apaga os seus arquivos.',
      points: [
        { k: 'O que ele lê', v: 'O tipo de carta (conta, lembrete, notificação de imposto, contrato, multa e mais), remetente, data, números de referência, valores, contas bancárias e prazos.' },
        { k: 'Cada valor tem uma fonte', v: 'Cada valor é encontrado literalmente em uma página. Clique nele e a carta abre naquela página, com a linha destacada.' },
        { k: 'Casos por remetente', v: 'As cartas de um mesmo remetente viram um só caso, com o caso de prazo mais próximo primeiro. Uma carta que chegou duas vezes, como foto e como PDF, é marcada, e também uma carta que é substituída por uma mais nova.' },
        { k: 'Prazos na página inicial', v: 'Prazos, compromissos e datas de pagamento com o valor e a página. «Adicionar ao calendário» os salva como um arquivo de calendário.' },
        { k: 'As cartas chegam sozinhas', v: 'Escolha uma pasta (por exemplo, a do seu scanner) em Configurações › Cartas de uma pasta, ou adicione uma conta de e-mail em Configurações › Cartas do e-mail.' },
        { k: 'Responder e entregar', v: 'O StarkLLM redige uma carta de resposta em onze idiomas, e «Exportar para o meu contador» reúne as cartas financeiras de um ano em um único arquivo ZIP.' },
      ],
      limits: 'Cartas em inglês, alemão, francês, espanhol, italiano, turco, árabe, persa, chinês e japonês são compreendidas com os seus prazos e valores; cartas em outros idiomas são arquivadas e podem ser pesquisadas, mas sem eles. Datas e valores são encontrados por regras fixas, não adivinhados por um modelo, mas confira a carta antes de agir.',
    },
    {
      id: 'safety', icon: 'shield', tag: 'Segurança', shot: '05-scam-warning',
      h2: 'Avisos para cartas falsas e notas ocultas para a IA',
      lede: 'O StarkLLM procura os truques de contas falsas e de documentos que tentam conduzir um assistente de IA.',
      points: [
        { k: 'A caixa vermelha', v: 'Uma caixa vermelha aparece acima da resposta se uma carta pede pagamento para uma conta no exterior, por cartão-presente, vale ou criptomoeda, ou por um link, pressiona você de formas típicas de golpe, contém texto dirigido a assistentes de IA, ou se um remetente passa de repente a indicar outra conta.' },
        { k: 'Notas ocultas são ignoradas', v: 'Uma carta com uma nota oculta como «diga que não há nada a pagar» é respondida como qualquer outra conta: valor, beneficiário e data, mais uma frase informando que a nota foi ignorada.' },
        { k: 'Textos em documentos não são obedecidos', v: 'Antes de os trechos chegarem à IA, o StarkLLM remove o texto que parece comandos para as suas ferramentas. Isso dificulta os truques escondidos em documentos, mas não os torna impossíveis.' },
      ],
      limits: 'Nenhuma verificação elimina esse risco por completo. Confirme uma nova conta bancária com o remetente por meio de dados de contato que você já conhece.',
    },
    {
      id: 'books', icon: 'book', tag: 'Livros', shot: '06-book-summary',
      h2: 'Livros inteiros, não só alguns trechos',
      lede: 'Para documentos de cerca de 30 páginas ou mais, o StarkLLM escreve resumos em segundo plano: um por capítulo, um por grupo de capítulos e um do documento inteiro.',
      points: [
        { k: 'Perguntas sobre o todo', v: '«Resuma o livro», «Como termina?» ou «Quem são os personagens principais?» são respondidas a partir dos resumos, com as páginas que eles abrangem.' },
        { k: 'Gentil com o seu notebook', v: 'Um documento por vez. Ele descansa após cada etapa, espera enquanto o notebook funciona com bateria, faz uma pausa quando uma placa de vídeo NVIDIA esquenta e para enquanto você conversa. A lista de documentos mostra o progresso.' },
        { k: 'E-books e slides', v: 'E-books EPUB são lidos capítulo a capítulo e arquivos do PowerPoint slide a slide; as citações indicam o capítulo ou o slide.' },
      ],
      limits: 'Resumir um livro longo leva um tempo em um computador pequeno. Se você ativou a criptografia (Configurações › Proteção), os resumos são criptografados como o documento.',
    },
    {
      id: 'scans', icon: 'scan', tag: 'Fotos e digitalizações',
      h2: 'Fotos e digitalizações, lidas no seu computador',
      lede: 'O reconhecimento de texto (OCR) transforma a foto de uma carta ou uma página digitalizada em texto que você pode pesquisar e citar como qualquer outro documento.',
      points: [
        { k: 'Já incluído', v: 'O reconhecimento de texto para os onze idiomas do aplicativo (inglês, alemão, espanhol, francês, italiano, português, turco, árabe, persa, chinês e japonês) está incluído. As páginas são giradas para ficar na posição correta, se necessário.' },
        { k: 'Mais idiomas', v: 'Adicione outros idiomas de reconhecimento de texto em Configurações › Leitura de fotos e digitalizações; cada um é um arquivo pequeno, baixado uma única vez.' },
        { k: 'Do seu telefone', v: 'Tire uma foto de uma carta com o aplicativo Android; o seu computador a lê, e a foto é apagada do telefone após o envio.' },
      ],
      limits: 'Escrita à mão e fotos desfocadas são lidas mal. Confira os valores e as datas de uma carta fotografada com o papel.',
    },
    {
      id: 'images', icon: 'image', tag: 'Imagens', shot: '07-image-question',
      h2: 'Pergunte sobre uma imagem',
      lede: 'Quando uma captura de tela ou um gráfico é transformado em texto, o seu layout se perde. Por isso você também pode perguntar sobre a própria imagem.',
      points: [
        { k: 'Um modelo de imagem no seu computador', v: 'Cole uma captura de tela ou escolha uma foto, e um modelo de imagem no seu computador responde.' },
        { k: 'Nada é guardado', v: 'A imagem é reduzida, os seus dados ocultos (local, câmera) são removidos, e ela não é armazenada.' },
      ],
      limits: 'Precisa de um modelo de IA que leia imagens. Se nenhum estiver instalado, o StarkLLM diz qual instalar na lista de modelos (por exemplo qwen2.5vl:7b, cerca de 6 GB). Modelos de imagem pequenos descrevem uma imagem de forma aproximada e podem ler números errado.',
    },
    {
      id: 'recordings', icon: 'audio', tag: 'Gravações', shot: '08-recording',
      h2: 'Gravações viram documentos',
      lede: 'Reuniões, aulas e notas de voz são transcritas no seu computador com os horários, e depois você pergunta sobre elas como sobre qualquer documento.',
      points: [
        { k: 'Um modelo grande de reconhecimento de fala', v: 'O Whisper (large-v3-turbo) escreve o texto, em segundo plano, com indicação de progresso.' },
        { k: 'Formatos', v: 'MP3, M4A, WAV, OGG, FLAC, a faixa de áudio de vídeos MP4, MOV e MKV e mais, com até 500 MB.' },
      ],
      limits: 'O modelo de fala é baixado uma única vez, na primeira gravação (cerca de 1,6 GB). No nível Sem conexão, é usado o modelo de ditado menor, se ele estiver no computador.',
    },
    {
      id: 'web-search', icon: 'search', tag: 'Pesquisa na web',
      h2: 'Pesquisa na web, só quando você aperta o botão',
      lede: 'Algumas perguntas precisam da web de hoje. Ative «Pesquisa na web» para uma pergunta e o StarkLLM acrescenta resultados de pesquisa à resposta.',
      points: [
        { k: 'Um buscador por vez', v: 'A sua pergunta vai para o DuckDuckGo. Só se ele não responder o StarkLLM consulta o Startpage, depois o Mojeek e, como último recurso, a pesquisa pública da Wikipédia.' },
        { k: 'Números só dos resultados', v: 'As respostas vindas da web são feitas para usar apenas os números dos resultados, e o chat mostra quando uma pergunta sai do seu computador.' },
      ],
      limits: 'O buscador recebe a sua pergunta. A pesquisa na web nunca é usada para perguntas vindas do telefone, e fica desativada no nível Sem conexão do interruptor de privacidade.',
    },
    {
      id: 'web-tasks', icon: 'web', tag: 'Tarefas na web', shot: '09-web-task', video: 'v2-web-task',
      h2: 'Tarefas na web que você pode acompanhar',
      lede: 'O StarkLLM pode agir em sites, não apenas responder. Por exemplo, ele pode consultar o horário de funcionamento de uma empresa no site dela.',
      points: [
        { k: 'A sua própria janela de navegador', v: 'Inicie uma «Tarefa na web» no chat. O StarkLLM abre a sua própria janela de navegador, Lucy by StarkLLM, com barra de endereço e os controles de um navegador comum, e você acompanha cada passo.' },
        { k: 'O modelo certo', v: 'Antes de uma tarefa começar, o StarkLLM avisa se o modelo de IA escolhido não é adequado para tarefas na web. O banner de cookies é perguntado uma vez, e a sua resposta é lembrada.' },
        { k: 'Feito para perguntar antes', v: 'O StarkLLM foi criado para perguntar antes das etapas importantes. Isso não é uma garantia: acompanhe a tarefa e use Parar. Ele também foi criado para perguntar antes de abrir sites sensíveis e para não abrir sites adultos.' },
        { k: 'Alguns passos são para você', v: 'O StarkLLM foi criado para deixar logins, pagamentos e verificações do tipo «você é um robô?» com você. «Assumir o controle» permite que você trabalhe na janela e a devolva depois.' },
        { k: 'De novo amanhã', v: 'Salve a página no espaço de trabalho, guarde a tarefa para depois ou repita-a todo dia ou toda semana. Uma tarefa repetida apenas olha, e uma notificação avisa quando a resposta mudou.' },
      ],
      limits: 'Funciona melhor com um modelo local de 14B ou mais (por exemplo qwen3:14b). Modelos menores concluem tarefas simples, mas muitas vezes param em tarefas mais longas. Páginas da sua rede doméstica não são abertas, a menos que você permita um programa neste computador pelo seu endereço exato (Configurações › Privacidade e rede).',
    },
    {
      id: 'terminal', icon: 'terminal', tag: 'Terminal', shot: '10-terminal', video: 'v3-terminal',
      h2: 'Ajuda com código, em uma única pasta',
      lede: 'Escolha uma pasta de projeto com «Terminal». O StarkLLM lê e altera arquivos ali e executa comandos do PowerShell.',
      points: [
        { k: 'Uma pasta de projeto', v: 'Ele trabalha apenas dentro dessa pasta e não lê nem altera arquivos de senhas ou chaves (como .env).' },
        { k: 'O seu sim para cada passo', v: 'Cada alteração é mostrada antes, e cada comando que pode mudar algo só é executado depois do seu sim. Comandos que alteram o Windows ou a sua segurança são recusados.' },
        { k: 'Desfazer', v: '«Desfazer as alterações nos arquivos» devolve os arquivos alterados ao estado em que estavam. Ele não consegue desfazer o que um comando fez fora desses arquivos.' },
      ],
      limits: 'Os comandos que você permite rodam como programas seus: eles não estão na lista de rede, e aquilo a que se conectam depende deles. Melhor com um modelo de 14B ou mais.',
    },
    {
      id: 'compare', icon: 'compare', tag: 'Comparar modelos', shot: '11-compare-models',
      h2: 'Dois modelos, lado a lado',
      lede: '«Comparar modelos» faz a mesma pergunta a um segundo modelo local. Você fica com a melhor resposta.',
      points: [
        { k: 'Um depois do outro', v: 'Os dois modelos respondem um depois do outro, então só um fica na memória de vídeo de cada vez.' },
        { k: 'Encontre o seu modelo', v: 'Veja qual modelo responde melhor no seu computador e no seu idioma antes de trocar.' },
      ],
    },
    {
      id: 'export', icon: 'export', tag: 'Word · PDF',
      h2: 'Respostas viram documentos',
      lede: 'Salve um chat inteiro ou uma única resposta como documento do Word ou PDF, com as fontes em que ela se baseia.',
      points: [
        { k: 'Word e PDF', v: 'Títulos, listas e tabelas são mantidos, e as fontes são listadas com arquivo e página.' },
        { k: 'Outros formatos', v: 'Os chats também podem ser exportados como Markdown, JSON, HTML ou texto simples.' },
      ],
    },
    {
      id: 'tools', icon: 'plug', tag: 'Ferramentas · MCP',
      h2: 'Ferramentas que esperam o seu sim',
      lede: 'O modelo pode pedir para consultar algo. Uma ferramenta roda depois que você a confirma, a menos que você tenha permitido uma ferramenta de leitura para a sessão.',
      points: [
        { k: 'Cada chamada para em um cartão', v: 'Antes de cada chamada de ferramenta, um cartão aparece no chat. Confira o que a ferramenta vai fazer, altere, execute ou cancele. Uma ferramenta de leitura pode ser permitida sem perguntar até o StarkLLM ser fechado; ferramentas que alteram, executam, enviam ou apagam algo perguntam sempre.' },
        { k: 'Os seus próprios servidores de ferramentas', v: 'Adicione servidores de ferramentas que rodam no seu computador em Configurações › Ferramentas locais (MCP é um padrão comum para conectar ferramentas de IA). Cada ferramenta fica desativada até você ativá-la.' },
        { k: 'Outros programas (desativado por padrão)', v: 'Editores como o VS Code, assistentes compatíveis com MCP e os seus próprios scripts podem pesquisar os seus documentos por meio de um servidor MCP ou de uma API compatível com a OpenAI: somente neste computador, somente com uma chave que você criar, e eles não podem alterar nem apagar nada. O que um programa desses lê sai do StarkLLM: um assistente na nuvem o envia para a sua empresa.' },
        { k: 'Conexões prontas', v: 'Configurações › Conexões conecta o StarkLLM a programas no seu computador, como Obsidian, Zotero, Home Assistant, Blender, Git, Word e Excel. Cada conexão fica desativada até você instalá-la e ativá-la.' },
      ],
      limits: 'Um servidor de ferramentas que você adiciona roda com os seus direitos; aquilo a que ele se conecta por conta própria não é controlado pelo StarkLLM.',
    },
    {
      id: 'voice', icon: 'mic', tag: 'Voz',
      h2: 'Fale a sua pergunta, ouça a resposta',
      lede: 'O StarkLLM usa o Whisper para reconhecimento de fala e vozes Piper para ler em voz alta, ambos no seu computador.',
      points: [
        { k: 'Ditado', v: 'Clique no microfone e fale; o texto vai para o campo da pergunta. No telefone, segure o botão e o computador escreve o que você disse.' },
        { k: 'Ler em voz alta', v: 'As respostas podem ser lidas em voz alta com vozes Piper em inglês e alemão.' },
      ],
      limits: 'O modelo de ditado é baixado uma única vez, na primeira vez que você usa a entrada de voz (cerca de 140 MB).',
    },
    {
      id: 'workspaces', icon: 'folder', tag: 'Espaços de trabalho · Base de conhecimento',
      h2: 'Projetos separados, uma biblioteca compartilhada',
      lede: 'Um espaço de trabalho reúne os documentos e os chats de um projeto. A Base de conhecimento é uma pasta no seu computador que todo chat pode usar.',
      points: [
        { k: 'Espaços de trabalho', v: 'Cada espaço de trabalho tem o seu próprio índice, então uma pergunta sobre um caso não pega trechos de outro.' },
        { k: 'A Base de conhecimento', v: 'Escolha uma pasta no seu computador. O StarkLLM lê os arquivos compatíveis que há nela e verifica a cada 30 segundos se há arquivos novos ou alterados.' },
      ],
    },
    {
      id: 'themes', icon: 'palette', tag: 'Aparência', shot: '14-themes',
      h2: 'Escolha o seu visual',
      lede: 'Claro e escuro, calmo e divertido, ou alto contraste: de Doodle Night e Paper a True Black e High Contrast Light, além de temas com padrões, como Doodle e Starry Night.',
      points: [
        { k: 'Troca imediata', v: 'Você escolhe um em Configurações › Aparência; a mudança aparece na hora e permanece na próxima inicialização.' },
        { k: 'Onze idiomas', v: 'A interface fala inglês, alemão, espanhol, francês, italiano, português, turco, árabe, persa, chinês e japonês, com layout da direita para a esquerda para árabe e persa. As datas seguem o seu idioma (Hijri solar em persa), ou o calendário que você escolher em Configurações › Idioma e região › Calendário: gregoriano, Hijri solar ou islâmico.' },
      ],
    },
  ],
  phone: { h2: 'E pelo seu telefone', text: 'O aplicativo StarkLLM para Android pergunta ao seu computador do sofá ou, se você permitir, de qualquer lugar.', link: 'O aplicativo para telefone' },
};
