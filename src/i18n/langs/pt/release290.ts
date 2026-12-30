// StarkLLM 2.9.0 (pt): news pill, changelog entry and manual section, written from the release notes of the app
// (RELEASE_NOTES.md) in a shorter form, and the words of the first Mac version (`mac`, src/i18n/release290.ts).
// Nothing of it shows before the GitHub release is 2.9.0 or newer (src/i18n/release281.ts); the Mac download and the
// Mac requirements show only when that release has the Mac disk image.
export default {
  "tag": "Novidades da 2.9.0",
  "pill": "StarkLLM para Mac, português, tabelas de PDFs",
  "title": "StarkLLM para Mac, português, tabelas de PDFs, datas que são calculadas",
  "notes": "- **StarkLLM para Mac.** A primeira versão para Macs com chip da Apple. Veja “StarkLLM para Mac” mais abaixo.\n- **Português.** O aplicativo, a ajuda e o instalador agora falam português. É o décimo primeiro idioma.\n- **Tabelas em PDFs.** Uma tabela com bordas em um PDF pode ser vista como tabela e salva como arquivo CSV ou Excel. A resposta indica a célula de onde vem, por exemplo “tabela 1, B2”. Um PDF adicionado antes desta versão precisa ser lido de novo primeiro.\n- **As datas são calculadas, não adivinhadas.** Os dias entre duas datas, os dias que faltam até uma data, os dias úteis e as datas do calendário persa são calculados pelo programa, e não pelo modelo de IA.\n- **Computadores lentos.** Uma resposta que demora demais não se perde mais: o que foi escrito fica, e o StarkLLM diz o que você pode fazer.\n- **PCs pequenos.** As respostas sobre os seus documentos chegam mais rápido em um PC com pouca memória e sem placa de vídeo.\n- **Conversas longas em persa, árabe e outras escritas** mantêm as informações do início.\n- **Uma carta, uma resposta.** Uma pergunta sobre “esta carta” é respondida só com essa carta, e não com outras cartas do espaço de trabalho.\n- **Botões que se explicam.** Aponte para um botão da caixa de mensagem, ou mantenha-o pressionado, e ele diz o que faz.\n- **E-mails salvos.** Um arquivo .eml pode ser adicionado como documento. Os anexos também são lidos.\n- **O que o StarkLLM sabe sobre você.** Você pode ver, alterar e apagar essas informações, e ligar ou desligar a memória em cada espaço de trabalho. O StarkLLM pergunta antes de guardar algo de uma conversa.\n- **Tamanho do texto e fontes.** Texto de 85 a 200 por cento e uma escolha de fontes. Uma delas é mais fácil de ler para quem tem dislexia.\n- **Configurações em dez páginas claras,** com uma lixeira para os itens apagados.\n- **Vozes.** Ditado nos seus idiomas e leitura em voz alta com uma voz para cada idioma.\n- **Esta carta é falsa?** A pergunta se uma carta é phishing ou falsa recebe a verificação de golpe em todos os idiomas.\n- **Backup.** Um espaço de trabalho que você abre enquanto um backup está em andamento não estraga mais o backup.\n- **Conversas longas.** Uma resposta que andava em círculos e foi interrompida não é mais copiada nas respostas seguintes.\n- **Modelos sem censura.** O Hub de modelos tem uma seção fechada só para modelos dos quais outras pessoas removeram as recusas. Cada cartão mostra o autor, a licença e o nosso próprio teste. Eles nunca são escolhidos sozinhos: você abre a seção e decide. Eles não são feitos pelo StarkLLM, e você é responsável pelo que faz com as respostas deles. São oferecidos para PCs com placa de vídeo de 8 GB ou mais.\n- **Modelos na nuvem.** Um modelo que roda nos servidores do Ollama tem a marca “Nuvem”, e as respostas dele dizem qual modelo as escreveu.\n- **Os seus próprios modelos.** Um modelo que você mesmo criou com o Ollama nunca vira sozinho o modelo de chat. Você ainda pode escolhê-lo no Hub de modelos.\n- **Um selo no topo** mostra se o StarkLLM está “Conectado”, “Offline” ou “Confidencial”.\n- **Em breve: instalar com winget e Homebrew.** Depois da publicação, o StarkLLM também poderá ser instalado pelo terminal: com winget no Windows e com Homebrew no Mac.\n- Mais melhorias de segurança e muitas correções menores.\n\n### StarkLLM para Mac (primeira versão)\n\n- **Você precisa de:** um Mac com chip da Apple (M1 ou mais recente), macOS 15 ou mais recente, 8 GB de memória (16 GB ou mais é melhor), 15 GB de espaço livre e do [Ollama](https://ollama.com), que executa os modelos de IA. Macs com Intel não são compatíveis.\n- **Instalação:** abra o arquivo .dmg e arraste o StarkLLM para Aplicativos. O aplicativo é assinado e verificado pela Apple.\n- **Macs com menos de 20 GB de memória** recebem o modelo de IA menor em uma instalação nova.\n- **Ainda não no Mac:** tarefas web na janela de navegador do próprio StarkLLM, o terminal, conexões que iniciam um programa, a gravação do som do Mac em uma reunião e a instalação automática de atualizações. O StarkLLM avisa sobre uma nova versão e abre a página de download.\n\n### O app de Android\n\n- **Português.** O app de Android também fala português.\n- **Tablets.** Em uma janela larga, a lista de conversas e a conversa aberta ficam lado a lado. Em persa e em árabe, a lista fica à direita.\n- **Idioma.** Mudar o idioma muda o app inteiro de uma vez. O idioma pode ser escolhido antes de vincular o celular ao PC.\n- **O que você digitou continua lá** quando você gira o tablet e quando o Android fechou o app em segundo plano.\n- **Uma nova página de conversa e uma nova página inicial.** O app diz com sinceridade se consegue chegar ao PC, e abre também sem ele.\n\nAs respostas dependem do modelo de IA e ainda podem estar erradas: confira uma data ou um valor importante na carta.\n\nSeus documentos, conversas e o índice de busca ficam como estão.",
  "manual": {
    "nav": "Novidades da 2.9.0",
    "h2": "Novidades da 2.9.0",
    "intro": "Com o StarkLLM 2.9.0 há uma primeira versão para Macs com chip da Apple, o aplicativo fala português, as tabelas de PDFs podem ser vistas e salvas, e as datas são calculadas pelo programa em vez do modelo de IA. Tudo o que é novo na 2.8.4 (mais abaixo) continua fazendo parte dele."
  },
  "mac": {
    "was": "Mac: em breve. A versão para Mac está nos testes finais e será lançada em breve, assinada com o nosso certificado de desenvolvedor da Apple.",
    "now": "Mac: chip da Apple (M1 ou mais recente) com macOS 15 ou mais recente. Macs com Intel não são compatíveis.",
    "lede": "Grátis para Windows 10 e 11 e para Macs com chip da Apple. Seus documentos ficam no seu computador.",
    "button": "Baixar a v{v} para Mac (.dmg)",
    "h": "StarkLLM para Mac (primeira versão)",
    "os": "macOS {v} ou mais recente",
    "chip": [
      "Processador",
      "Chip da Apple (M1 ou mais recente). Macs com Intel não são compatíveis."
    ],
    "ollama": [
      "Também é preciso",
      "Ollama, que executa os modelos de IA (ollama.com)"
    ],
    "install": "Instalação no Mac: abra o arquivo .dmg e arraste o StarkLLM para Aplicativos. O aplicativo é assinado e verificado pela Apple.",
    "notYet": "Ainda não no Mac: tarefas web na janela de navegador do próprio StarkLLM, o terminal, conexões que iniciam um programa, a gravação do som do Mac em uma reunião e a instalação automática de atualizações. O StarkLLM avisa sobre uma nova versão e abre a página de download.",
    "size": "Tamanho do arquivo para Mac",
    "file": "imagem de disco para Mac",
    "verify": "Verifique no Terminal do Mac:",
    "terminal": "No Mac, instale o StarkLLM com o arquivo .dmg da página de download.",
    "desc": "Baixe o StarkLLM {v} para Windows e Mac: um assistente de IA gratuito e de código aberto que responde a partir dos seus documentos. Instalador, SHA-256.",
    "winButton": "Baixar a v{v} para Windows (.exe)",
    "termText": "Uma linha no Terminal baixa a versão mais recente do GitHub, confere a soma de verificação SHA-256, a assinatura da Apple e a verificação feita pela Apple, e só então copia o StarkLLM para Aplicativos.",
    "swap": [
      [
        "Windows 10 e 11, 64 bits.",
        "Windows e Mac."
      ],
      [
        "· Windows 10 e 11 ·",
        "· Windows e Mac ·"
      ]
    ],
    "featuresNote": "Tarefas web e o terminal ainda não estão no Mac.",
    "metaSwap": [
      "PC com Windows",
      "PC com Windows ou no seu Mac"
    ],
    "faqQ": "Existe uma versão para Mac?",
    "heroMac": "Baixar para Mac",
    "heroAny": "Baixar grátis",
    "metaMac": "Mac com chip da Apple"
  }
};
