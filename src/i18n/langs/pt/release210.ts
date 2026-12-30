// StarkLLM 2.10 (pt): news pill, manual section, help note, three new help problems and feature points, written from
// the merged changes since 2.9.2 and the app's own help (frontend/help/en). The changelog entry (title, notes) comes
// with the release notes. Nothing of it shows before the GitHub release is 2.10.0 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novidades da 2.10",
  "pill": "Converse com o StarkLLM, traduza cartas, preencha formulários",
  "manual": {
    "nav": "Novidades da 2.10",
    "h2": "Novidades da 2.10",
    "intro": "Com o StarkLLM 2.10 você pode conversar com o StarkLLM e ouvir a resposta, ler uma carta ao lado da tradução no seu idioma, receber ajuda com um formulário PDF e escanear uma carta direto para a caixa de entrada. Tudo o que era novo na 2.9 (abaixo) continua incluído.",
    "list": "- **Falar.** Segure um botão, fale e ouça a resposta. Sua voz é transcrita no seu computador e não é guardada. O StarkLLM sempre diz que a voz dele é uma voz de IA.\n- **Traduzir uma carta.** Na visualização, **Traduzir** mostra a carta e uma tradução em palavras simples lado a lado, parágrafo por parágrafo. Só um modelo no seu computador traduz. Vale o original.\n- **Formulários PDF.** O StarkLLM lista os campos de um formulário e explica cada um com **O que coloco aqui?**. **Preencher** propõe apenas o que ele sabe pela sua memória e diz de onde vem. Depois salve ou imprima o formulário.\n- **Escanear uma carta.** Na **Caixa de entrada**, um scanner da sua rede doméstica escaneia direto para o StarkLLM. Todas as páginas viram um só PDF.\n- **Chat temporário.** Um chat que não é salvo nem lembrado. Ele desaparece quando você o fecha.\n- **Voltar em um chat.** **Voltar até aqui** retira as mensagens posteriores, e **Novo chat a partir daqui** começa um novo chat nesse ponto. As mensagens retiradas vão para a lixeira.\n- **Bloquear o StarkLLM com o Windows Hello.** Desativado por padrão. Enquanto o StarkLLM está bloqueado, seus chats ficam ocultos e seu celular não pode usá-lo.\n- **Prazos como calendário.** Os prazos podem aparecer como lista ou como calendário, em persa com o calendário persa.\n- **Uma pergunta antes de enviar segredos.** Quando uma mensagem parece uma senha, um PIN, um código, um número de cartão ou um IBAN, o StarkLLM pergunta antes de enviá-la."
  },
  "help": "Novidades da 2.10: Falar, a tradução de uma carta, formulários PDF, o botão de escanear na caixa de entrada, o chat temporário e o bloqueio com o Windows Hello. A central de ajuda no app (F1) explica cada uma dessas funções.",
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
        "v": "O StarkLLM lista os campos de um formulário PDF e explica cada um em palavras simples com “O que coloco aqui?”. “Preencher” propõe apenas o que ele sabe pela sua memória e diz de onde vem. Números fiscais, de identidade e bancários você mesmo digita. Depois salve ou imprima o formulário."
      },
      {
        "k": "Voltar em um chat",
        "v": "“Voltar até aqui” retira de um chat as mensagens posteriores, e “Novo chat a partir daqui” começa um novo chat nesse ponto. As mensagens retiradas vão para a lixeira e podem ser recuperadas."
      }
    ],
    "privacy-switch": [
      {
        "k": "Chat temporário",
        "v": "Para uma pergunta da qual nada deve ficar: um chat temporário não é salvo, não é lembrado e não aparece na pesquisa. Ele desaparece quando você o fecha."
      },
      {
        "k": "Bloqueio com o Windows Hello",
        "v": "Desativado por padrão. O StarkLLM pede o Windows Hello ao iniciar e depois que você se ausentou. Até lá, seus chats ficam ocultos e seu celular não pode usar o StarkLLM. O bloqueio oculta o StarkLLM; ele não criptografa nada."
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
      }
    ]
  }
};
