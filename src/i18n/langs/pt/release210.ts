// StarkLLM 2.10 (pt): news pill, manual section, help note, three new help problems and feature points, written from
// the merged changes since 2.9.2 and the app's own help (frontend/help/en), and the changelog entry
// (title, notes) from the release notes (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.10.0 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novidades da 2.10",
  "pill": "Converse com o StarkLLM, traduza cartas, preencha formulários",
  "title": "Converse com o StarkLLM, volte em um chat, e uma caixa de mensagem que pergunta antes",
  "notes": "- **Falar.** Segure um botão, fale e ouça a resposta. O StarkLLM escreve o que você disse, mostra por um momento para você poder cancelar e lê a resposta em voz alta enquanto ela é escrita. Você pode parar a voz falando. No começo, o StarkLLM diz que é uma IA, e o painel mostra “Voz de computador” enquanto ele fala. O Falar lê a mesma resposta do chat, com cada número como está escrito. Também funciona com teclado e leitor de tela. A voz funciona no seu computador.\n- **Voltar em um chat.** “Voltar até aqui” move as mensagens posteriores para a lixeira, e “Desfazer” as traz de volta. “Novo chat a partir daqui” copia o chat até uma mensagem e continua dali.\n- **Chat temporário.** Um chat que não é salvo. Ele não aparece em nenhuma lista, pesquisa ou backup, nunca lê nem grava na memória e é removido de vez quando você o fecha.\n- **Uma senha no chat.** Quando uma mensagem contém uma senha, um PIN, um código ou um número de cartão, a caixa de mensagem pergunta antes de enviá-la. “Lembrar isto” pergunta antes de guardar um texto assim. Um IBAN não interrompe uma mensagem e nunca é guardado na memória.\n- **Escanear com um scanner de rede.** O StarkLLM encontra um scanner na sua rede doméstica (eSCL), verifica-o e escaneia uma carta direto para a caixa de entrada. Um scanner salvo pode ser removido. Várias páginas viram um só PDF. Os textos do scanner estão mais simples, em todos os idiomas.\n- **Celular: uma carta com várias páginas.** O computador pode transformar as fotos de uma carta em um só PDF. Os apps de celular vão usar isso em uma versão futura.\n- **Celular: a carta certa.** Uma pergunta feita pelo celular é respondida com base na carta que você acabou de enviar ou mostrar, não em outra. Isso também vale quando você anexa uma carta em um chat ou a fotografa ali, e quando várias cartas novas chegam juntas.\n- **Celular: mais.** O celular mostra os prazos e as dicas dos próximos 30 dias, e os lembretes também chegam quando o computador está desligado. Um novo celular só é pareado depois que você pressiona “Permitir” no computador, e o celular e o computador mostram os mesmos seis dígitos. O certificado do computador é renovado sem parear de novo. Fora de casa, “Inacessível” aparece em até 15 segundos e diz o motivo.\n- **Falar: um microfone sem som.** Se o microfone não abre ou não dá nenhum som, o Falar agora encerra a vez com uma mensagem em vez de ficar esperando. Se você soltou o botão antes de o microfone estar aberto, o painel diz o motivo.\n- **Falar: um modelo de fala com muitos erros.** Antes de você falar pela primeira vez, o Falar avisa quando o modelo de fala comete muitos erros no seu idioma (persa, árabe e agora híndi). Um modelo melhor está a um clique (**Baixar**). Ele só é baixado se você disser sim.\n- **Celular: ler o código.** A câmera do Android lê o código de pareamento com mais facilidade, e depois de 10 segundos sem resultado o app diz o que tentar: diminuir o brilho da tela do computador, ou fechar a câmera e colar o link. Se o computador não aceitou o celular, **Ler de novo** abre a câmera outra vez. A câmera só abre quando você toca, não sozinha.\n- **Celular: a câmera do iPhone para o código.** A câmera do iPhone foca no meio da imagem, aproxima um pouco para que você não precise segurar o celular tão perto e mede a luz no código. Depois de 10 segundos sem resultado, a página diz o que tentar: mostrar o código inteiro, a cerca de 30 cm, diminuir o brilho da tela do computador ou colar o link.\n- **Avisos antes dos prazos.** A página inicial mostra um cartão para cada prazo, com um botão “Concluído”. O StarkLLM também avisa sobre o último dia para cancelar um contrato e conta os dias úteis antes da última etapa. Você pode reativar as dicas de uma carta pela lista de prazos.\n- **Um calendário de prazos.** Os prazos podem aparecer como lista ou como calendário. O calendário volta até dois meses. Em persa, é usado o calendário solar da Hégira.\n- **Correções no “Lembrar isto”.** Uma lembrança salva mantém o espaço de trabalho e o chat da sua mensagem, mesmo quando você abre outro chat antes de salvá-la. Quando a memória está desativada, “Lembrar isto” avisa e oferece ativá-la. Em um novo espaço de trabalho, a memória fica desativada até você ativá-la.\n- **Recibos e datas.** Um recibo que está sozinho em um scanner é lido uma segunda vez com um leve reforço do contraste, e o StarkLLM encontra nele muito mais informações. Uma data que começa pelo ano e não tem um mês no meio, como 1305/21/06, é apontada como difícil de ler. As linhas ao lado de um logotipo sólido são lidas, então o remetente não se perde mais. Os testes de leitura têm mais cartas em francês, espanhol, italiano, chinês e japonês, além de recibos de lojas.\n- **Respostas mais rápidas em computadores pequenos.** Um computador pequeno mantém o modelo de chat carregado entre as perguntas, faz uma única busca por pergunta para documentos, lembranças e chats anteriores, e reaproveita o chat para pedidos secundários. O resumo do chat é feito antes da resposta. Muitos pedidos ao mesmo tempo não esperam mais uns pelos outros. Se um modelo não disser nada por dez minutos enquanto carrega, a página para e avisa.\n- **O modelo que combina com o seu idioma.** O StarkLLM responde com o modelo de IA no seu computador que melhor escreve o idioma da sua mensagem. Ele só escolhe entre modelos que já estão lá e não baixa nada. Um interruptor nas configurações desativa isso, e um modelo que você mesmo escolheu permanece. Uma dica exibida uma única vez indica um modelo melhor que não está instalado. Novas instalações em computadores pequenos recebem um modelo que escreve melhor em árabe e japonês.\n- **Traduzir uma carta.** O original e uma tradução em palavras simples ficam lado a lado. O StarkLLM confere valores, datas e nomes em cada parágrafo.\n- **Formulários PDF.** O StarkLLM mostra os campos de um formulário PDF e explica “O que coloco aqui?”. Os dados que ele conhece preenchem os campos, e você pode imprimir o formulário preenchido.\n- **Bloquear o StarkLLM.** O app pode pedir o Windows Hello (Touch ID no Mac) ao iniciar e depois que você se ausentou. Vem desativado por padrão. Se o Windows Hello não puder ser usado de forma alguma (removido, desativado ou sem funcionar), a página de bloqueio informa que o StarkLLM também abre depois que você bloqueia o computador (tecla Windows + L) e entra no Windows novamente.\n- **Novos idiomas.** Russo, híndi e indonésio, no app, na ajuda e no Android. O Android também fala o português de Portugal, e dez textos que ainda mostravam palavras brasileiras agora estão em português de Portugal.\n- **Dizer “computador”, não “PC”.** O app, os apps de celular e a ajuda agora dizem “computador”. A linha sobre privacidade diz: “O StarkLLM não envia nada a menos que você ative um recurso online.”\n- **Relatar um problema nesta resposta.** Você pode relatar um problema em uma resposta pelo computador e pelo Android. O relato fica no computador.\n- **Ajuda.** “O que mais posso fazer?” na central de ajuda leva às tarefas na web, ao n8n e ao seu celular. Novas páginas de ajuda sobre o Falar, o teclado e o leitor de tela, formulários, memória, chat temporário, escaneamento, perguntas sobre o terminal e versões do n8n. Uma página “Novidades do StarkLLM 2.10” lista as mudanças em palavras simples.\n- **Conexões.** Uma página com uma lista verificada: cada item mostra suas plataformas. Paperless-ngx, Nextcloud e Hora são novidades, e MarkItDown e Docling podem ser instalados. Uma ferramenta recebe apenas os arquivos das pastas que você escolheu. Toda instalação pergunta a você antes. Um Nextcloud na internet precisa de https.\n- **Perguntas antes dos passos.** As tarefas na web e as ferramentas usam um único cartão de confirmação para passos arriscados. A pergunta sobre um comando de terminal mostra o próprio comando, suas partes e os caracteres ocultos. “Permitir para esta tarefa” só é oferecido para comandos que apenas olham um projeto Git. As tarefas na web têm mais cuidado com páginas da web.\n- **n8n.** O StarkLLM pede que você use uma versão atual do n8n e a mantenha atualizada.\n- **Respostas melhores.** Uma resposta que dá errado ganha mais uma tentativa direcionada. Uma resposta sobre uma carta de golpe nunca aconselha o que a carta pede. Um valor vem apenas da carta sobre a qual você perguntou, e o nome curto de um órgão encontra o nome completo. Os valores seguem o idioma do app. Uma opinião sobre o StarkLLM é respondida com os fatos dele próprio, sem busca na web. Palavras de assunto em persa e árabe dão nome à carta.\n- **Chats longos.** Suas instruções permanentes ficam em segundo plano e não são repetidas nas respostas.\n- **Datas em russo e híndi.** Cartas em russo e híndi são lidas com o dia primeiro, como na maior parte da Europa.\n- **Uma falha durante uma atualização.** Se o computador parar no meio de uma gravação, o StarkLLM ainda abre depois. A cópia dos seus dados feita antes de uma atualização é gravada primeiro com um nome temporário, então uma cópia interrompida nunca parece uma cópia completa.\n- **Um início mais rápido.** O mecanismo do StarkLLM inicia cerca de 3,5 segundos mais rápido, porque suas maiores verificações de cartas de golpe só são preparadas quando a primeira carta precisa delas.\n- **Banco de dados ocupado.** Quando outra parte do StarkLLM está salvando, um pedido agora espera até 30 segundos em vez de falhar depois de 5.\n- **Mac: sem travar.** Uma pergunta do macOS sobre as Chaves não trava mais o StarkLLM.\n- **Mac: os celulares continuam pareados.** Se a pergunta das Chaves ainda não foi respondida, ou se você responder “Não permitir”, o StarkLLM mantém o certificado da conexão com o celular. Seus celulares continuam pareados e não precisam parear de novo.\n- **Excluir definitivamente.** Os dados que você exclui definitivamente são sobrescritos no banco de dados, não apenas marcados como livres. Na primeira vez que abre depois da atualização, o StarkLLM regrava o banco de dados uma vez, depois de fazer uma cópia dele e somente quando há espaço livre suficiente no disco. A tela de inicialização avisa, e isso pode levar alguns minutos. Em um espaço de trabalho compartilhado, a atividade mostra “um documento excluído” em vez do nome de um documento que você excluiu definitivamente. Se a regravação falhar, por exemplo porque não há espaço, ela é tentada mais uma vez uma semana depois, e não a cada inicialização, e a cópia feita para ela nunca substitui a cópia feita antes de uma atualização.\n- **29 de fevereiro.** Uma frase sobre o dia 29 de fevereiro sem ano, por exemplo sobre anos bissextos, não recebe mais uma linha de correção errada.\n- **Falar: as primeiras palavras são mantidas.** Quando você fala por cima da voz, as primeiras palavras que você diz não se perdem mais: elas são enviadas com o resto da sua vez.\n- **Falar: a pausa.** “Enviar quando eu parar de falar” espera 1,2 segundo de silêncio em todos os idiomas, então uma pausa para pensar não envia mais a sua vez cedo demais.\n- **Formulários PDF: seus campos ficam.** Os valores que você digitou permanecem quando você usa “Voltar aos campos” e retorna. “Salvar cópia preenchida” responde na hora, também em um computador lento.\n- **Celular: o código é mais fácil de ler.** O código de pareamento em Configurações → Celular está maior e fica sobre uma borda branca, também no tema escuro.\n- **Celular: fora e de volta.** Um app de celular aberto percebe em cerca de 15 segundos que o computador saiu ou voltou. Se o computador removeu o celular, o app diz que ele não está mais pareado.\n- **Celular: um documento em um chat.** No Android, um documento que você anexa em um chat aparece como uma pequena etiqueta acima da caixa de mensagem até a resposta chegar. No iPhone, ele vai junto com a sua próxima pergunta, como no Android.\n- **iPhone: textos revisados.** 26 textos do app para iPhone em espanhol, francês, italiano, turco, árabe, persa, chinês e japonês foram corrigidos, por exemplo nomes de botões e configurações que eram diferentes dos do app.\n- **iPhone: VoiceOver e texto grande.** O VoiceOver lê o mês de uma data como palavra. Com texto grande, a Lucy e o ponto de um prazo aumentam, e os títulos dos chats não são cortados.\n- **Relatar um problema nesta resposta, no celular.** Um relato feito ou retirado no celular aparece em cerca de 20 segundos no chat que está aberto no computador.\n- **Menus.** Os menus abaixo da primeira resposta ficam por cima dos botões ao lado do chat.\n- **O registro não cita nomes de documentos.** O registro do mecanismo identifica um documento apenas por um número, não pelo nome. O registro do mecanismo sem Docker guarda apenas as três últimas inicializações.\n- **Computadores pequenos: o resumo espera.** Em um computador pequeno, o resumo de um chat longo é feito quando o chat está parado, então ele não disputa mais com a sua próxima pergunta.\n- **Russo, híndi e indonésio: a caixa de mensagem pergunta antes.** A verificação feita antes de um PIN, um código de uso único ou uma senha ser enviado ou salvo agora conhece as palavras para eles em russo, híndi e indonésio.\n- **Celular: uma rede pública.** Quando o Windows marca a sua rede doméstica como “Pública”, Configurações → Celular oferece um botão que abre as configurações de rede do Windows. O próprio StarkLLM não muda nada ali.\n- **Android: mais fácil de tocar.** Todo botão do app para Android tem pelo menos 48 dp para tocar, também quando a tela está ampliada. A aparência continua como era.\n- **Celular: fotos de uma carta.** Uma carta com várias fotos enviadas pelo celular não é mais recusada pelo computador quando a conexão com o celular a deixa passar.\n- **Scanner: páginas em PDF.** As páginas de um PDF que vêm de um scanner são lidas uma de cada vez e em um tamanho limitado, e uma sessão guarda apenas quantas páginas ela permite. Um PDF com defeito gera um erro do scanner em vez de uma falha do programa.\n- **Fala.** A biblioteca de áudio do mecanismo está fixada na versão que funciona com o modelo de fala, então uma versão mais nova não pode mais fazer a fala parar de funcionar.\n- **Cuidado diário com seus dados.** O StarkLLM copia um banco de dados mais antigo antes que esta versão o altere. Um teste de backup confere com exatidão os dados de pesquisa armazenados. Nunca há um segundo mecanismo sobre os mesmos dados. O ícone na bandeja do sistema diz que “Confidencial” não envia documentos para fora.\n- **Código-fonte das partes GPL.** As versões exatas, a oferta por escrito e os arquivos-fonte acompanham cada versão.\n- **Temas.** O contraste de cada tema é verificado como ele é desenhado e corrigido onde estava baixo.\n- Muitas correções menores.\n\nSeus documentos e chats continuam como estão.",
  "manual": {
    "nav": "Novidades da 2.10",
    "h2": "Novidades da 2.10",
    "intro": "Com o StarkLLM 2.10 você pode conversar com o StarkLLM e ouvir a resposta, ler uma carta ao lado da tradução no seu idioma, receber ajuda com um formulário PDF e escanear uma carta direto para a caixa de entrada. Tudo o que era novo na 2.9 (abaixo) continua incluído.",
    "list": "- **Falar.** Segure um botão, fale e ouça a resposta. Sua voz é transcrita no seu computador e não é guardada. O StarkLLM sempre diz que a voz dele é uma voz de IA.\n- **Traduzir uma carta.** Na visualização, **Traduzir** mostra a carta e uma tradução em palavras simples lado a lado, parágrafo por parágrafo. Só um modelo no seu computador traduz. Vale o original.\n- **Formulários PDF.** O StarkLLM lista os campos de um formulário e explica cada um com **O que coloco aqui?**. **Preencher** propõe apenas o que ele sabe pela sua memória e diz de onde vem. Depois salve ou imprima o formulário.\n- **Escanear uma carta.** Na **Caixa de entrada**, um scanner da sua rede doméstica escaneia direto para o StarkLLM. Todas as páginas viram um só PDF.\n- **Chat temporário.** Um chat que não é salvo nem lembrado. Ele desaparece quando você o fecha.\n- **Voltar em um chat.** **Voltar até aqui** retira as mensagens posteriores, e **Novo chat a partir daqui** começa um novo chat nesse ponto. As mensagens retiradas vão para a lixeira.\n- **Bloquear o StarkLLM com o Windows Hello.** Desativado por padrão. Enquanto o StarkLLM está bloqueado, seus chats ficam ocultos e seu celular não pode usá-lo.\n- **Prazos como calendário.** Os prazos podem aparecer como lista ou como calendário, em persa com o calendário persa.\n- **Uma pergunta antes de enviar segredos.** Quando uma mensagem parece uma senha, um PIN, um código, um número de cartão ou um IBAN, o StarkLLM pergunta antes de enviá-la."
  },
  "help": "Novidades da 2.10: Falar, a tradução de uma carta, formulários PDF, o botão de escanear na caixa de entrada, o chat temporário e o bloqueio com o Windows Hello. A central de ajuda no app (F1) explica cada uma dessas funções. A página “Novidades do StarkLLM 2.10” da central de ajuda lista as mudanças em palavras simples.",
  "problems": {
    "h": "Novidades da 2.10",
    "items": [
      {
        "q": "29. O Falar não me ouve, ou não ouço nenhuma resposta",
        "cause": "O Falar precisa do microfone, de um modelo de fala no seu computador e de uma voz para o idioma da resposta. Sem uma voz para esse idioma, a resposta é apenas escrita.",
        "fix": [
          "Permita o microfone para o StarkLLM nas configurações do Windows (Privacidade > Microfone) ou, no Mac, nos Ajustes do Sistema (Privacidade e Segurança > Microfone).",
          "Segure o botão durante todo o tempo em que fala, ou ative “Tocar para começar e parar”. Um toque curto demais é ignorado.",
          "Verifique se “Ler as respostas em voz alta” está ativado. Adicione uma voz em Configurações > Aparência e idioma > Idiomas.",
          "Se a voz interromper a si mesma, use fones de ouvido ou desative “Interromper falando”."
        ]
      },
      {
        "q": "30. “Nenhum scanner encontrado”",
        "cause": "O scanner e o computador precisam estar na mesma rede doméstica, e o interruptor de privacidade precisa estar em “Conectado”. Alguns scanners não respondem à busca.",
        "fix": [
          "Ligue o scanner e tire-o do modo de espera. Verifique se ele não está em uma rede de convidados.",
          "Coloque o interruptor de privacidade, no topo, em “Conectado”.",
          "Digite o endereço do scanner (por exemplo 192.168.1.40) e escolha “Adicionar scanner”. O endereço está no visor do scanner ou na lista de aparelhos do seu roteador.",
          "Se o seu scanner não consegue escanear pela rede, faça-o salvar em uma pasta e adicione essa pasta em Configurações > Documentos e cartas > Cartas de uma pasta."
        ]
      },
      {
        "q": "31. “Para traduzir é preciso um modelo que funcione neste computador”",
        "cause": "O StarkLLM traduz uma carta apenas com um modelo de IA no seu computador, nunca com um modelo na nuvem.",
        "fix": [
          "Escolha na Central de modelos um modelo que funcione neste computador e pressione “Traduzir” de novo.",
          "Uma carta muito longa é traduzida em partes. “Parar” encerra a tradução; o que já foi traduzido fica."
        ]
      }
    ]
  },
  "features": {
    "documents": [
      {
        "k": "Traduzir uma carta",
        "v": "Pressione “Traduzir” na visualização: a carta e uma tradução em palavras simples ficam lado a lado, parágrafo por parágrafo. Valores, datas e IBANs são conferidos com o original. Só um modelo no seu computador traduz, e vale o original."
      },
      {
        "k": "Formulários PDF",
        "v": "O StarkLLM lista os campos de um formulário PDF e explica cada um em palavras simples com “O que coloco aqui?”. “Preencher” propõe apenas o que ele sabe pela sua memória e diz de onde vem. Números fiscais, de identidade e bancários você mesmo digita. O que você digitou permanece quando você volta aos campos. Depois salve ou imprima o formulário."
      },
      {
        "k": "Voltar em um chat",
        "v": "“Voltar até aqui” retira de um chat as mensagens posteriores, e “Novo chat a partir daqui” começa um novo chat nesse ponto. As mensagens retiradas vão para a lixeira e podem ser recuperadas."
      },
      {
        "k": "Excluir definitivamente",
        "v": "Os dados que você exclui definitivamente são sobrescritos no banco de dados, não apenas marcados como livres. Na primeira vez que abre depois da atualização, o StarkLLM regrava o banco de dados uma vez, depois de fazer uma cópia dele e somente quando há espaço livre suficiente no disco. Isso pode levar alguns minutos."
      }
    ],
    "privacy-switch": [
      {
        "k": "Chat temporário",
        "v": "Para uma pergunta da qual nada deve ficar: um chat temporário não é salvo, não é lembrado e não aparece na pesquisa. Ele desaparece quando você o fecha."
      },
      {
        "k": "Bloqueio com o Windows Hello",
        "v": "Desativado por padrão. O StarkLLM pede o Windows Hello ao iniciar e depois que você se ausentou. Até lá, seus chats ficam ocultos e seu celular não pode usar o StarkLLM. O bloqueio oculta o StarkLLM; ele não criptografa nada. Se o Windows Hello não puder ser usado de forma alguma, o StarkLLM também abre depois que você bloqueia o computador (tecla Windows + L) e entra no Windows novamente."
      }
    ],
    "inbox": [
      {
        "k": "Prazos como calendário",
        "v": "Veja os prazos como lista ou como calendário. Em persa, o calendário usa os meses persas."
      },
      {
        "k": "Um cartão para cada prazo",
        "v": "A página inicial mostra um cartão para cada prazo que se aproxima, com um botão “Concluído”."
      }
    ],
    "safety": [
      {
        "k": "Uma pergunta antes de enviar segredos",
        "v": "Quando uma mensagem parece uma senha, um PIN, um código, um número de cartão ou um IBAN, o StarkLLM pergunta antes de enviá-la."
      }
    ],
    "scans": [
      {
        "k": "Escanear uma carta",
        "v": "Na Caixa de entrada, um scanner da sua rede doméstica escaneia direto para o StarkLLM, sem driver para instalar. Todas as páginas viram um só PDF. O interruptor de privacidade precisa estar em “Conectado”, e as páginas vão apenas do scanner para o seu computador."
      }
    ],
    "voice": [
      {
        "k": "Falar",
        "v": "Segure um botão, fale e ouça a resposta. Sua voz é transcrita no seu computador e não é guardada. Você pode parar a voz com Esc ou falando. O StarkLLM sempre diz que a voz dele é uma voz de IA, não uma pessoa."
      },
      {
        "k": "Fale do seu jeito",
        "v": "Segure o botão ou a barra de espaço, ou toque uma vez para começar e outra para enviar. “Enviar quando eu parar de falar” e “Sempre confirmar antes de enviar” ficam nas configurações da conversa por voz. O Falar funciona com o teclado e com um leitor de tela."
      },
      {
        "k": "A resposta como está escrita",
        "v": "O Falar lê a mesma resposta do chat, com cada valor, data e número como está escrito. Um IBAN é lido em grupos de quatro. Uma resposta longa para em um bom ponto, e “Ler o resto” continua."
      },
      {
        "k": "Sempre uma voz de computador",
        "v": "No começo, o Falar diz que é uma voz de IA, e o painel mostra “Voz de computador” enquanto ele fala. Se o microfone não dá nenhum som, o Falar encerra a vez com uma mensagem. Esses avisos não podem ser desativados."
      }
    ]
  },
  "phone": {
    "h2": "Novidades no celular com a 2.10",
    "items": [
      {
        "icon": "key",
        "title": "Pareamento que você permite",
        "text": "O celular e o computador mostram os mesmos seis dígitos, e um celular só é pareado depois que você pressiona “Permitir” no computador. O código no computador está maior e fica sobre uma borda branca, e a câmera só abre quando você toca. Se a câmera não ler o código em 10 segundos, o app diz o que tentar."
      },
      {
        "icon": "calendar",
        "title": "Lembretes com o computador desligado",
        "text": "O celular guarda os prazos e as dicas dos próximos 30 dias, então os lembretes chegam mesmo com o computador desligado. Nenhuma conta na nuvem é usada."
      },
      {
        "icon": "doc",
        "title": "A carta certa",
        "text": "Uma pergunta feita pelo celular é respondida com base na carta que você acabou de enviar ou mostrar, também quando você fotografa uma carta dentro de um chat."
      },
      {
        "icon": "home",
        "title": "Claro quando não consegue conectar",
        "text": "Fora de casa, o app mostra “Inacessível” em até 15 segundos e diz o motivo, e percebe com a mesma rapidez quando o computador volta. Se o computador removeu o celular, o app avisa. O computador renova o certificado dele sem parear de novo."
      },
      {
        "icon": "chat",
        "title": "Um documento em um chat",
        "text": "Um documento que você anexa em um chat vai junto com a sua próxima pergunta, no Android e no iPhone. Um relato sobre uma resposta feito no celular aparece no computador em cerca de 20 segundos."
      },
      {
        "icon": "phone",
        "title": "iPhone: VoiceOver e texto grande",
        "text": "O VoiceOver lê o mês de uma data como palavra. Com texto grande, a Lucy e o ponto de um prazo aumentam, e os títulos dos chats não são cortados."
      },
      {
        "icon": "globe",
        "title": "Mais idiomas",
        "text": "O app para Android agora também fala russo, híndi, indonésio e o português de Portugal."
      }
    ],
    "pairNote": "Desde a 2.10, o celular e o computador mostram então os mesmos seis dígitos. Se forem iguais, pressione “Permitir” no computador."
  }
};
