export default {
  meta: {
    title: 'Telefone: StarkLLM para Android | StarkLLM',
    description: 'O aplicativo StarkLLM para Android pergunta ao seu PC sobre os seus documentos, envia fotos de cartas e mostra os seus prazos. Em casa, diretamente; fora de casa, só se você permitir; criptografado do telefone até o seu PC.',
  },
  hero: {
    eyebrow: 'Android · prévia',
    h1: 'O seu telefone pergunta. O seu PC responde.',
    lede: 'O aplicativo StarkLLM para Android trabalha junto com o seu PC. Os documentos, o índice e o modelo de IA ficam no PC; o telefone pergunta, envia fotos de cartas e mostra os seus prazos.',
  },
  does: {
    h2: 'O que o telefone faz',
    items: [
      { icon: 'chat', title: 'Perguntar sobre os seus documentos', text: 'Espaços de trabalho e chats do seu PC, respostas que aparecem à medida que são escritas, com os documentos usados mostrados abaixo, e o aviso para citações que não estão nos seus documentos.' },
      { icon: 'camera', title: 'Enviar cartas', text: 'Tire uma foto de uma carta ou compartilhe um PDF de outro aplicativo. O seu PC a lê, inclusive o texto em fotos. As fotos são apagadas do telefone depois do envio.' },
      { icon: 'calendar', title: 'Prazos', text: 'Atrasados, hoje, esta semana, mais adiante. «Concluído» marca um prazo no PC; um widget na tela inicial mostra os três próximos.' },
      { icon: 'mic', title: 'Ditado', text: 'Segure o botão do microfone e fale. O modelo de fala do seu PC escreve o que você disse, não um serviço online.' },
      { icon: 'pc', title: 'Este PC', text: 'Conexão, versão, modelo de IA, backup e proteção de relance. Com a permissão mais alta (3/3): iniciar um backup ou colocar o StarkLLM no modo Sem conexão, confirmado com a sua impressão digital.' },
      { icon: 'lock', title: 'Bloqueio do aplicativo', text: 'Impressão digital ao abrir o aplicativo. Enquanto estiver ativado, não há capturas de tela nem pré-visualização nos aplicativos recentes.' },
    ],
  },
  pair: {
    h2: 'Vinculado em três passos, em casa',
    steps: [
      { t: 'Ative', v: 'No PC, abra Configurações › Telefone e ative a conexão com o telefone. Ela vem desativada por padrão.' },
      { t: 'Mostre o QR code', v: 'O código vale por 5 minutos e só funciona uma vez.' },
      { t: 'Leia-o com o aplicativo', v: 'O telefone memoriza o certificado do PC e, a partir daí, só se comunica com esse PC.' },
    ],
    note: 'Um telefone pode ser vinculado a vários PCs, e Configurações › Telefone no PC lista todos os telefones com «Remover».',
  },
  connects: { h2: 'Como ele se conecta', levelsH: 'Para cada telefone, você escolhe o que ele pode fazer' },
  relay: {
    h2: 'O que o relé vê e o que ele não vê',
    lede: 'Fora de casa, o telefone e o seu PC se encontram no relé do StarkLLM. Uma conexão direta é tentada primeiro, e o relé é a alternativa. A criptografia vai do telefone até o seu PC nos dois casos, então o relé apenas repassa bytes.',
    cols: ['O relé vê', 'O relé nunca vê', 'O relé guarda'],
    sees: ['Para qual PC é uma conexão (um ID aleatório)', 'Quando uma conexão é feita', 'Quantos dados passam', 'Os endereços IP do telefone e do PC (usados apenas contra abusos, não armazenados)'],
    never: ['As suas perguntas e respostas', 'Os seus documentos e fotos', 'O token do dispositivo ou a sua conta'],
    keeps: ['Um ID aleatório por PC', 'Um hash do segredo do PC', 'Nenhum conteúdo e nenhum registro de conteúdo'],
  },
  limits: {
    h2: 'Bom saber',
    items: [
      'O aplicativo é uma prévia. O aplicativo para iPhone chega em breve.',
      'Fora de casa, só funciona enquanto o PC estiver ligado, o StarkLLM estiver em execução e o interruptor de privacidade estiver em «Conectado».',
      'Fora de casa, uma conexão direta criptografada é tentada primeiro, e o relé é a alternativa. Uma conexão direta depende das redes e nem sempre é possível.',
      'Uma pergunta feita pelo telefone é respondida no seu PC, sem pesquisa na web e sem modelos na nuvem, também fora de casa.',
      'Android 10 ou mais recente. O aplicativo não tem análise de uso nem serviço de relatório de falhas, e não usa os serviços em segundo plano do Google (Google Play Services).',
    ],
  },
  play: { h2: 'Como obter o aplicativo Android', text: 'O aplicativo Android está no Google Play em fase de teste. Envie o seu endereço de e-mail para info@starkllm.com para receber o link.' },
  shots: { pc: '12-settings-phone', phone: 'phone-01-chat' },
};
