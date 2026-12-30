// /models "Which AI model is right for me?" (pt). English source and the type: src/i18n/models.ts.
import type { ModelsText } from '../../models';

const t: ModelsText = {
  nav: 'Qual modelo?',
  title: 'Qual modelo de IA é o certo para mim? | StarkLLM',
  description: 'Qual modelo de IA combina com as suas cartas, documentos longos, fotos de cartas ou um PC pequeno: os modelos do StarkLLM comparados, com o tamanho do download e o que o seu PC precisa.',
  eyebrow: 'Modelos',
  h1: 'Qual modelo de IA é o certo para mim?',
  lede: 'Na primeira abertura, o StarkLLM examina o seu PC e escolhe um modelo que combina com ele. Você pode trocá-lo quando quiser. Esta página mostra qual modelo serve para qual uso. Todos os modelos funcionam no seu próprio PC.',
  tableH: 'Pelo que você quer fazer',
  cols: ['Se você quer …', 'Modelo', 'Download', 'O seu PC precisa de'],
  rows: {
    letters: { want: 'Cartas, contas e prazos em um notebook comum', needs: '8 GB de memória. Não precisa de placa de vídeo.', note: 'O StarkLLM o escolhe na maioria dos notebooks. Bom para valores, datas e respostas curtas.' },
    long: { want: 'Documentos longos e contratos, respostas mais cuidadosas', needs: 'Uma placa de vídeo com 11 GB de memória de vídeo, ou um Mac com 24 GB de memória.', note: 'O StarkLLM o escolhe em PCs como estes. As respostas dele são mais cuidadosas que as do modelo pequeno.' },
    best: { want: 'As respostas mais cuidadosas, tarefas web e o terminal', needs: 'Uma placa de vídeo com 20 GB de memória de vídeo, ou um Mac com 32 GB de memória.', note: 'O StarkLLM o escolhe em PCs como estes. As tarefas web e o terminal funcionam melhor com um modelo deste tamanho ou maior.' },
    photos: { want: 'Fotos e digitalizações de cartas', needs: 'Pequeno: 8 GB de memória. Médio: 11 GB de memória de vídeo. Grande: 20 GB de memória de vídeo.', note: 'Um modelo de imagens lê a foto; depois o modelo de chat responde. O StarkLLM o baixa na primeira vez que você adiciona uma foto ou uma digitalização.' },
    small: { want: 'Um PC antigo ou pequeno', needs: 'No mínimo 4 GB de memória, 8 GB é melhor.', note: 'O modelo menor e mais rápido. Ele erra mais com documentos: confira as respostas dele.' },
  },
  changeH: 'Como trocar o modelo',
  change: 'Escolha o modelo no seletor de modelos (Modelo de IA, no canto inferior esquerdo da barra lateral). O Hub de modelos lista os modelos e mostra se eles cabem no seu PC. Um novo modelo responde a partir da sua próxima pergunta; os seus chats permanecem.',
  knowH: 'Bom saber',
  know: [
    'Um modelo maior responde com mais cuidado, mas é mais lento e precisa de mais memória.',
    'A primeira resposta depois de abrir demora mais: o modelo é carregado primeiro.',
    'Todo modelo aqui pode errar. Confira uma data ou um valor importante na carta.',
    'Os modelos funcionam no seu PC com o Ollama. Depois do download, funcionam sem internet.',
  ],
  modH: 'Modelos sem o treinamento de segurança (“uncensored”)',
  mod: [
    'Algumas pessoas compartilham cópias de modelos abertos cujo treinamento de segurança foi removido ou enfraquecido. Muitas vezes são chamados de “uncensored” ou “abliterated”.',
    'O StarkLLM não oferece, não lista nem recomenda esses modelos, e nunca escolhe um sozinho. Se você instalar um pelo nome, ele funciona como qualquer outro modelo fora da nossa lista.',
    'Lembre-se: um modelo assim recusa menos, por isso pode dar com mais facilidade respostas prejudiciais ou erradas. Não o verificamos, e ele vem de pessoas que não conhecemos. Instale modelos só de fontes em que você confia.',
  ],
  source: 'Tamanhos e requisitos como no Hub de modelos do StarkLLM 2.9.',
};
export default t;
