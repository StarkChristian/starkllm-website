// /models "Which AI model is right for me?" (es). English source and the type: src/i18n/models.ts.
import type { ModelsText } from '../../models';

const t: ModelsText = {
  nav: '¿Qué modelo?',
  title: '¿Qué modelo de IA es el adecuado para mí? | StarkLLM',
  description: 'Qué modelo de IA va bien con sus cartas, documentos largos, fotos de cartas o un PC pequeño: los modelos de StarkLLM comparados, con el tamaño de descarga y lo que necesita su PC.',
  eyebrow: 'Modelos',
  h1: '¿Qué modelo de IA es el adecuado para mí?',
  lede: 'En el primer inicio, StarkLLM examina su PC y elige un modelo que le conviene. Puede cambiarlo cuando quiera. Esta página muestra qué modelo va bien para cada uso. Todos los modelos funcionan en su propio PC.',
  tableH: 'Según lo que quiera hacer',
  cols: ['Si quiere …', 'Modelo', 'Descarga', 'Su PC necesita'],
  rows: {
    letters: { want: 'Cartas, facturas y plazos en un portátil normal', needs: '8 GB de memoria. No hace falta tarjeta gráfica.', note: 'StarkLLM lo elige en la mayoría de los portátiles. Va bien para importes, fechas y respuestas cortas.' },
    long: { want: 'Documentos largos y contratos, respuestas más cuidadosas', needs: 'Una tarjeta gráfica con 11 GB de memoria de vídeo, o un Mac con 16 GB de memoria.', note: 'StarkLLM lo elige en PC como estos. Sus respuestas son más cuidadosas que las del modelo pequeño.' },
    best: { want: 'Las respuestas más cuidadosas, tareas web y el terminal', needs: 'Una tarjeta gráfica con 20 GB de memoria de vídeo, o un Mac con 32 GB de memoria.', note: 'StarkLLM lo elige en PC como estos. Las tareas web y el terminal funcionan mejor con un modelo de este tamaño o mayor.' },
    photos: { want: 'Fotos y escaneos de cartas', needs: 'Pequeño: 8 GB de memoria. Mediano: 11 GB de memoria de vídeo. Grande: 20 GB de memoria de vídeo.', note: 'Un modelo de imágenes lee la foto y después responde el modelo de chat. StarkLLM lo descarga la primera vez que añade una foto o un escaneo.' },
    small: { want: 'Un PC antiguo o pequeño', needs: 'Al menos 4 GB de memoria, mejor 8 GB.', note: 'El modelo más pequeño y rápido. Se equivoca más con los documentos: compruebe sus respuestas.' },
  },
  changeH: 'Cómo cambiar el modelo',
  change: 'Elija el modelo en el selector de modelos (Modelo de IA, abajo a la izquierda en la barra lateral). El Centro de modelos enumera los modelos e indica si encajan con su PC. Un modelo nuevo responde a partir de su siguiente pregunta; sus chats se conservan.',
  knowH: 'Bueno saber',
  know: [
    'Un modelo más grande responde con más cuidado, pero es más lento y necesita más memoria.',
    'La primera respuesta después de un inicio tarda más: primero se carga el modelo.',
    'Todos los modelos de aquí pueden equivocarse. Compruebe una fecha o un importe importante en la carta.',
    'Los modelos funcionan en su PC con Ollama. Después de la descarga funcionan sin internet.',
  ],
  modH: 'Modelos sin su entrenamiento de seguridad («uncensored»)',
  mod: [
    'Algunas personas comparten copias de modelos abiertos a los que se les quitó o redujo el entrenamiento de seguridad. A menudo se llaman «uncensored» o «abliterated».',
    'StarkLLM no ofrece, no enumera ni recomienda estos modelos, y nunca elige uno por sí mismo. Si instala uno por su nombre, funciona como cualquier otro modelo fuera de nuestra lista.',
    'Tenga en cuenta: un modelo así rechaza menos, por lo que puede dar con más facilidad respuestas dañinas o erróneas. No lo hemos comprobado y procede de personas que no conocemos. Instale modelos solo de fuentes de confianza.',
  ],
  source: 'Tamaños y requisitos como en el Centro de modelos de StarkLLM 2.9.',
};
export default t;
