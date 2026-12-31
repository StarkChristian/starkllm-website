import { V, RELEASE } from '../../../data/release';

// Os tamanhos vêm da própria versão publicada, então não podem ficar desatualizados.
const mb = (b: number, locale: string) => (b / 1_000_000).toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const bytes = (b: number, locale: string) => b.toLocaleString(locale);
const SETUP = RELEASE.setup.size, PORTABLE = RELEASE.portable?.size ?? 0;
const L = 'pt-BR';

export default {
  meta: { title: 'Download | StarkLLM', description: `Baixe o StarkLLM ${V} para Windows 10 e 11: um assistente de IA gratuito e de código aberto que responde a partir dos seus documentos. Instalador, SHA-256.` },
  hero: { eyebrow: 'Download', h1: 'Baixar o StarkLLM', lede: 'Grátis para Windows 10 e 11. Seus documentos ficam no seu computador.' },
  helpCallout: { h: 'A instalação não funciona?', text: 'O StarkLLM traz o próprio mecanismo; o único outro programa de que precisa é o Ollama, para os modelos de IA, e ele também pode instalá-lo para você. A página de ajuda tem uma lista de verificação com um teste para cada passo e soluções para os problemas mais comuns.', link: 'Abrir Ajuda e solução de problemas' },
  release: {
    h2: 'Pacote da versão',
    facts: [
      ['Versão', `v${V} para Windows (tudo incluído; só o Ollama é adicionado, e o StarkLLM pode instalá-lo)`],
      ['Licença', 'Apache 2.0 (código aberto)'],
      ['Tamanho do instalador', `${mb(SETUP, L)} MB (${bytes(SETUP, L)} bytes)`],
      ...(PORTABLE ? [['Tamanho do aplicativo portátil', `${mb(PORTABLE, L)} MB (${bytes(PORTABLE, L)} bytes)`]] : []),
    ],
    installer: `Baixar o instalador v${V} (.exe)`,
    portable: 'Portátil (.exe)',
    github: 'GitHub',
    shaH: 'Somas de verificação SHA-256',
    shaLede: 'Para ter certeza de que o arquivo está completo e inalterado antes de executá-lo, compare a soma de verificação SHA-256 do seu download:',
    setupLabel: `StarkLLM-v${V}-Setup.exe (instalador do Windows)`,
    portableLabel: `StarkLLM-v${V}-Portable.exe (executável portátil)`,
    verify: 'Confira no PowerShell:',
  },
  setup: {
    h2: 'Passos de instalação',
    intro: 'O StarkLLM traz o próprio mecanismo; não precisa de Docker Desktop nem de WSL2. A primeira inicialização baixa os modelos de IA que você ainda não tem (cerca de 3 a 10 GB) e, se você permitir, o Ollama; as inicializações seguintes levam segundos. Já instalou (2.0.7 ou posterior)? Configurações › Sobre o StarkLLM › Verificar atualizações › Baixar e instalar.',
    steps: [
      { t: 'Execute o instalador do StarkLLM', v: `Baixe e execute o StarkLLM-v${V}-Setup.exe. O instalador contém o mecanismo e cria atalhos na área de trabalho.` },
      { t: 'Inicie o StarkLLM', v: 'Clique no atalho do StarkLLM. O aplicativo inicia o mecanismo e verifica o Ollama.' },
      { t: 'Instale o Ollama se ele estiver faltando', v: 'Se o Ollama não estiver instalado, a janela oferece «Instalar o Ollama para mim»: o StarkLLM baixa o instalador oficial em ollama.com (cerca de 2 GB), verifica a assinatura e o instala; não são necessários direitos de administrador. Você também pode instalar o Ollama por conta própria em ollama.com.' },
      { t: 'Espere a primeira inicialização', v: 'O StarkLLM baixa os modelos de IA (um modelo de chat da família qwen3 que o StarkLLM escolhe conforme o hardware deste computador, e o nomic-embed-text; modelos adequados que você já tenha no Ollama são usados), mostra o progresso e depois abre em uma janela própria. Se algo estiver faltando, a janela diz o que é e como corrigir (registros: %APPDATA%\\StarkLLM\\engine.log e engine-native.log).' },
      { t: 'Crie um espaço de trabalho e adicione um documento', v: 'O StarkLLM faz o login por você como usuário deste computador; você não precisa criar uma conta online. Crie um espaço de trabalho, adicione um documento e faça uma pergunta sobre ele.' },
    ],
  },
  prereq: {
    h2: 'Lista de pré-requisitos',
    lede: 'Antes de iniciar o StarkLLM, confirme que você tem tudo o que segue:',
    items: [
      ['Sistema operacional', 'Windows 10 ou 11 (64 bits). Mac: em breve. A versão para Mac está nos testes finais e será lançada em breve, assinada com o nosso certificado de desenvolvedor da Apple.'],
      ['Software', 'Apenas o Ollama, para os modelos de IA. O StarkLLM pode instalar a versão oficial para você («Instalar o Ollama para mim»), ou você a baixa em ollama.com. Docker Desktop e WSL2 não são mais necessários desde a v2.2.'],
      ['Modelos e disco', 'Baixados automaticamente na primeira inicialização (cerca de 3 a 10 GB). Mantenha pelo menos 15 GB de espaço livre em disco.'],
      ['Hardware', 'No mínimo 8 GB de RAM, 16 GB recomendados. Uma placa de vídeo é opcional, mas muito recomendada: uma com pelo menos 6 GB de memória própria deixa as respostas bem mais rápidas. Desde a v2.3, o StarkLLM também permite que o Ollama use a placa de vídeo integrada AMD Radeon e Intel Arc/Iris. O StarkLLM escolhe o modelo de IA conforme o computador; o manual lista qual.'],
      ['Formatos compatíveis', 'Documentos: PDF, Word (DOCX, com tabelas), Excel (XLSX), PowerPoint (PPTX), EPUB, TXT, Markdown, CSV, JSON, XML, HTML, registros e imagens (PNG, JPG, WEBP, TIFF, com OCR), até 100 MB. Gravações: MP3, M4A, WAV, OGG, FLAC, a trilha de áudio de vídeos MP4, MOV e MKV e mais, até 500 MB.'],
    ],
  },
  smart: {
    h2: 'Assinatura de código: como conferir o instalador',
    text: 'Desde a v2.1.2, o instalador, o StarkLLM.exe e o desinstalador são assinados com um certificado de assinatura de código da Certum emitido em nome de «Open Source Developer Christian Stark», com carimbo de data e hora. A assinatura permite que o Windows verifique o editor e mostra que os arquivos não foram alterados depois de assinados. O atualizador integrado só instala atualizações assinadas com esse nome.',
    checkH: 'Confira a assinatura você mesmo',
    check: [
      `Clique com o botão direito no instalador baixado (StarkLLM-v${V}-Setup.exe) e escolha Propriedades.`,
      'Abra a guia Assinaturas Digitais. O signatário deve ser «Open Source Developer Christian Stark».',
      'Selecione a assinatura e clique em Detalhes. O Windows deve dizer «Esta assinatura digital está OK».',
    ],
    dlls: 'Algumas peças feitas por outros projetos (arquivos DLL) não são assinadas por nós. É intencional: o instalador, o StarkLLM.exe, o desinstalador e os arquivos de programa do mecanismo são assinados.',
    warnH: 'O Windows ainda mostra um aviso (SmartScreen ou Smart App Control)?',
    warn: 'A assinatura permite que o Windows verifique o editor, mas o Windows ainda pode avisar sobre um arquivo que não viu com frequência. Confira o nome do editor como descrito acima e compare a soma de verificação SHA-256. Se as duas coincidirem, você pode continuar (no SmartScreen: Mais informações e depois Executar assim mesmo). Se o nome for diferente, se a guia Assinaturas Digitais não existir ou se a soma de verificação não coincidir, não execute o arquivo: baixe-o novamente desta página e avise-nos em info@starkllm.com. Não desative o Smart App Control, o SmartScreen nem qualquer outra configuração de segurança para instalar o StarkLLM.',
  },
  notes: { h: 'Notas importantes', items: ['O StarkLLM é gratuito e de código aberto (Apache 2.0), para uso pessoal, de pesquisa e comercial.', 'Fornecido «no estado em que se encontra», sem garantia nem responsabilidade de qualquer tipo.'] },
  walk: {
    h2: 'Tour pelo aplicativo',
    lede: 'Um passo a passo do que você verá ao executar o StarkLLM no seu computador.',
    steps: [
      { t: 'Passo 1: base de conhecimento e espaços de trabalho', v: 'Vincule pastas locais para indexar documentos em uma base de conhecimento permanente.', kind: 'kb', alt: 'Configuração da base de conhecimento do StarkLLM (interface em inglês)' },
      { t: 'Passo 2: chat com os seus documentos', v: 'Faça uma pergunta e veja de qual arquivo vem cada resposta.', kind: 'chat', alt: 'Chat do StarkLLM com documentos (interface em inglês)' },
      { t: 'Passo 3: fontes que você pode conferir', v: 'Clique em uma fonte abaixo de uma resposta para ler, palavra por palavra, os trechos em que ela se baseou, e abra o documento naquela página.', kind: 'sources', alt: 'Os trechos em que uma resposta se baseou, mostrados palavra por palavra, com um link para a página (interface em inglês)' },
      { t: 'Passo 4: ferramentas locais seguras', v: 'Revise, edite e aprove as chamadas do modelo a ferramentas internas diretamente no chat.', kind: 'tool' },
      { t: 'Passo 5: 23 temas', v: 'Alterne na hora entre Noite de rabiscos, Papel, Alto contraste escuro e mais.', kind: 'appearance', alt: 'Configurações do StarkLLM e galeria de temas (interface em inglês)' },
    ],
  },
  faq: {
    h2: 'Perguntas frequentes',
    items: [
      ['Meus dados saem do meu computador?', 'O StarkLLM foi projetado para manter seus dados no seu computador. Seus documentos ficam no seu computador e a IA roda no seu computador por meio do Ollama. Nada sai do seu computador a menos que você ative um recurso online opcional, por exemplo: a pesquisa na web, uma tarefa na web, um provedor de modelos na nuvem, uma importação da web, as cotações de mercado, o celular fora de casa (diretamente ou pelo relay do StarkLLM) ou a verificação de atualizações; a página de Privacidade lista todos eles. Configurações › Privacidade e rede lista cada conexão que o StarkLLM faz, e o modo de privacidade «Offline» recusa todas elas. Os comandos que você permite no Terminal e os servidores de ferramentas que você adiciona são executados como programas seus e não aparecem na lista.'],
      ['Existe um aplicativo para o meu celular?', 'Sim, para Android, como prévia. Ele funciona em conjunto com o StarkLLM no seu computador. O aplicativo para Android está no Google Play em fase de teste. Envie seu endereço de e-mail para info@starkllm.com para receber o link.'],
      ['O StarkLLM é gratuito?', 'Sim. É gratuito e de código aberto sob a licença Apache 2.0, para uso pessoal, de pesquisa e comercial. Sem assinaturas, sem telemetria e sem planos ocultos. Fornecido «no estado em que se encontra», sem garantia.'],
      ['Por que as respostas podem ser lentas?', 'A velocidade depende do seu hardware. Sem uma placa de vídeo própria, a IA roda no processador principal, que é muito mais lento. Uma placa de vídeo com pelo menos 6 GB de memória própria deixa as respostas bem mais rápidas.'],
      ['O instalador é assinado? E se o SmartScreen ou o Smart App Control me avisar?', 'Sim. Desde a v2.1.2, o instalador, o StarkLLM.exe e o desinstalador são assinados por «Open Source Developer Christian Stark», para que o Windows possa verificar o editor. Se o Windows ainda avisar, confira o nome do editor (clique com o botão direito no instalador, Propriedades, Assinaturas Digitais) e compare a soma de verificação SHA-256 desta página. Execute o arquivo somente se as duas coincidirem. Não desative o Smart App Control nem qualquer outra configuração de segurança.'],
      ['De que hardware eu preciso?', 'No mínimo 8 GB de RAM (16 GB recomendados) e 15 GB livres em disco. O StarkLLM escolhe o modelo de IA conforme o seu computador: qwen3:4b no processador ou com uma placa de vídeo de até 10 GB de memória própria, qwen3:8b a partir de 11 GB, qwen3:14b a partir de 20 GB.'],
      ['Qual é a diferença entre o chat normal e o chat com documentos?', 'O chat normal usa apenas o que o modelo aprendeu no treinamento. O chat com documentos primeiro pesquisa nos seus documentos, entrega os trechos correspondentes ao modelo e mostra de onde vem a resposta.'],
      ['Qual é a diferença entre os documentos do espaço de trabalho e a base de conhecimento?', 'Os documentos do espaço de trabalho ficam isolados em um único projeto. A base de conhecimento é uma pasta global e permanente no seu computador que qualquer chat pode consultar.'],
      ['A janela diz «O StarkLLM não pôde ser iniciado». E agora?', 'O StarkLLM inicia o próprio mecanismo e o Ollama. Quando um passo falha, a janela lista o que está faltando (por exemplo, o Ollama não instalado, uma porta ocupada (outro programa está usando a mesma conexão), um arquivo de programa bloqueado pelo Windows ou um erro do mecanismo com as últimas linhas do registro) e tem um botão «Tentar novamente». Os registros ficam em %APPDATA%\\StarkLLM (engine.log e, para o mecanismo, engine-native.log). A página de ajuda lista as soluções.'],
      ['E se o aplicativo abre, mas o chat não se conecta?', 'O chat precisa do Ollama. Se a janela disse «O StarkLLM está em execução sem o ambiente de IA», instale ou inicie o Ollama e clique em «Tentar novamente»; o StarkLLM então baixa os modelos (um modelo de chat qwen3 adequado ao hardware do computador e o nomic-embed-text). O mecanismo conversa com o Ollama no seu computador em 127.0.0.1:11434.'],
      ['Posso inspecionar o código-fonte?', 'Sim. O StarkLLM é totalmente de código aberto no GitHub, em StarkChristian/StarkLLM, sob a licença Apache 2.0.'],
      ['Onde posso enviar comentários ou colaborar?', 'Agradecemos os seus comentários. Escreva para info@starkllm.com ou abra uma issue no repositório do GitHub.'],
    ],
  },
  terminal: {
    h2: 'Instalar pelo terminal',
    lede: 'Uma única linha no PowerShell baixa a versão mais recente do GitHub, verifica a soma SHA-256 e a assinatura (Christian Stark, Certum) e só então instala o StarkLLM para o seu usuário. Não são necessários direitos de administrador.',
    winH: 'Windows (PowerShell)',
    safeH: 'Mais seguro: baixar, ler e depois executar',
    safeText: `Baixe o script, leia-o e depois execute-o. As opções são descritas no próprio script e na página dele no GitHub.`,
    macH: 'macOS',
    soon: 'Em breve',
    macText: 'A versão para Mac está nos testes finais e será lançada em breve, assinada com o nosso certificado de desenvolvedor da Apple.',
    copy: 'Copiar',
    copied: 'Copiado',
    docs: 'O que o script verifica, passo a passo (GitHub)',
  },
  contribute: { h2: 'Colabore e sugira melhorias', text: 'O StarkLLM é um projeto aberto e em evolução. Se você encontrar um bug, tiver uma ideia de recurso ou quiser inspecionar o código-fonte:', repo: 'Explore o código-fonte e abra issues.', mail: 'E-mail' },
};
