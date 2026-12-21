// StarkLLM 2.8.3 (pt): news pill, changelog entry, manual section and feature points, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.3 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novidades da 2.8.3",
  "pill": "Conexões que iniciam e ferramentas que o chat realmente usa",
  "title": "Conexões que iniciam e ferramentas que o chat realmente usa",
  "notes": "- **As conexões com Git, Excel, Word, Blender e outros iniciam no Windows.** O Windows 11 com o Controle Inteligente de Aplicativos bloqueava os arquivos de programa deles. O StarkLLM agora traz um Python assinado pelo seu editor, de modo que nada sem assinatura precisa ser iniciado. Se uma dessas conexões não iniciava antes, remova-a em Configurações › Conexões e adicione-a de novo. O Excel e o Word agora pedem a pasta que podem usar: adicione esses dois de novo em qualquer caso.\n- **Suas ferramentas conectadas funcionam no chat.** Um pedido à conexão «Arquivos» era cortado quando a pasta tem um caminho longo («Malformed Tool Call JSON»), ou a resposta era que os seus documentos não dizem nada sobre o assunto. Os dois problemas foram corrigidos: o chat agora usa a ferramenta e pergunta a você antes de cada chamada, como antes.\n- **Mensagens mais claras.** Quando o Windows bloqueia um arquivo de programa de uma conexão, o StarkLLM avisa.\n- **O idioma da sua pergunta.** Em casos raros, uma pergunta mais longa em um idioma novo era respondida no idioma que o chat usava antes. Corrigido.\n\nToda conexão continua perguntando a você antes de ler ou alterar qualquer coisa. As respostas dependem do modelo de IA: um modelo pequeno ainda pode deixar passar uma ferramenta.\n\nSeus documentos, conversas e o índice de busca permanecem como estão.\n\n**A partir da 2.0.7 ou posterior:** Configurações › Sobre o StarkLLM › «Verificar atualizações» › «Baixar e instalar».",
  "manual": {
    "nav": "Novidades da 2.8.3",
    "h2": "Novidades da 2.8.3",
    "intro": "O StarkLLM 2.8.3 corrige as conexões com programas como Git, Excel, Word e Blender no Windows, e o chat agora usa as suas ferramentas conectadas. Tudo o que é novo na 2.8.2 (mais abaixo) continua fazendo parte dele."
  },
  "features": {
    "tools": [
      {
        "k": "Ferramentas conectadas no chat",
        "v": "Pergunte sobre um arquivo de uma pasta que você permitiu, e o chat usa a conexão para isso. Ele pergunta a você antes de cada chamada."
      }
    ]
  }
};
