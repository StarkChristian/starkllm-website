// StarkLLM 2.8.4 (pt): news pill, changelog entry, manual section and feature points, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.4 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novidades da 2.8.4",
  "pill": "Respostas mais rápidas em PCs pequenos, cópias de segurança mais confiáveis",
  "title": "Respostas mais rápidas em PCs pequenos, uma data de cancelamento que você pode conferir, cópias de segurança mais confiáveis",
  "notes": "- **PCs pequenos.** O modelo de IA que o StarkLLM configura em um PC com pouca memória agora responde na hora no chat, sem pensar antes. Se você já usa o `qwen3:4b`, continua com ele, e ele não escreve mais o seu raciocínio antes da resposta. No nosso teste em um PC sem placa de vídeo, duas frases levaram 7 segundos em vez de mais de 7 minutos.\n- **Cancelar um contrato a tempo.** Quando um contrato indica um término claro e um prazo de aviso prévio claro, o StarkLLM conta de trás para frente a partir desse término e mostra o término, o prazo e o último dia para dar o aviso, para que você possa conferi-los. Quando o contrato deixa margem para dúvida, o StarkLLM não indica nenhum dia e aponta a cláusula do contrato. A lista de prazos não mostra mais o término de um contrato como o último dia para dar o aviso. As respostas dependem do modelo de IA e ainda podem estar erradas: confira um prazo importante no contrato.\n- **Cópia de segurança.** Uma cópia de segurança feita enquanto documentos estão sendo lidos fica completa: o StarkLLM copia o índice de busca enquanto nada está sendo gravado nele e confere cada cópia. Se isso não funcionar, ele avisa. O StarkLLM tenta reparar um índice de busca danificado na próxima inicialização. Se isso falhar, você ainda pode fazer uma cópia de segurança criptografada: os seus documentos, conversas e configurações estão nela, as memórias salvas não, e o StarkLLM avisa isso.\n- **Restaurar uma cópia de segurança criptografada.** No Windows, a restauração de uma cópia de segurança criptografada ficava incompleta, também depois de reiniciar. Agora ela é concluída na próxima inicialização. Se uma restauração ainda estiver pendente no seu PC, esta versão a conclui quando você a abre: os dados da cópia de segurança passam então a ocupar o lugar dos dados atuais, que são mantidos até você excluir a cópia.\n- **Primeira inicialização sem o Ollama.** «Abrir o StarkLLM mesmo assim» mostrava uma página de login. Agora abre o aplicativo.\n- **Cópias de segurança que você já tem.** Mantenha as cópias .zip mais antigas tão privadas quanto os seus documentos, ou faça uma cópia nova com esta versão e exclua as antigas.\n- Ao restaurar uma cópia de segurança em um PC novo: depois, feche o StarkLLM por completo e abra-o de novo. Até lá, ele pode mostrar a página de login.\n\nSeus documentos e conversas permanecem como estão.\n\n**A partir da 2.0.7 ou posterior:** Configurações › Sobre o StarkLLM › «Verificar atualizações» › «Baixar e instalar».",
  "manual": {
    "nav": "Novidades da 2.8.4",
    "h2": "Novidades da 2.8.4",
    "intro": "Com o StarkLLM 2.8.4, PCs com pouca memória respondem na hora, o último dia para cancelar um contrato é contado de trás para frente a partir do término e mostrado para que você possa conferi-lo, e as cópias de segurança são verificadas com mais cuidado. Tudo o que é novo na 2.8.3 (mais abaixo) continua fazendo parte dele."
  },
  "features": {
    "inbox": [
      {
        "k": "Último dia para cancelar",
        "v": "Quando um contrato indica um término claro e um prazo de aviso prévio claro, o StarkLLM conta de trás para frente a partir desse término e mostra o término, o prazo e o último dia, para que você possa conferi-los. Quando o contrato deixa margem para dúvida, ele não indica nenhum dia e aponta a cláusula. Confira um prazo importante no contrato."
      }
    ]
  }
};
