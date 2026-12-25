export default {
  meta: {
    title: 'Teléfono: StarkLLM para Android | StarkLLM',
    description: 'La app StarkLLM para Android pregunta a su ordenador sobre sus documentos, envía fotos de cartas y muestra sus plazos. En casa, directamente; fuera de casa, solo si usted lo permite, con cifrado desde el teléfono hasta su ordenador.',
  },
  hero: {
    eyebrow: 'Android · vista previa',
    h1: 'Su teléfono pregunta. Su ordenador responde.',
    lede: 'La app StarkLLM para Android trabaja junto con su ordenador. Los documentos, el índice y el modelo de IA se quedan en el ordenador; el teléfono pregunta, envía fotos de cartas y muestra sus plazos.',
  },
  does: {
    h2: 'Qué hace el teléfono',
    items: [
      { icon: 'chat', title: 'Preguntar sobre sus documentos', text: 'Los espacios de trabajo y los chats de su ordenador, respuestas que van apareciendo, con los documentos utilizados debajo, y el aviso de citas que no están en sus documentos.' },
      { icon: 'camera', title: 'Enviar cartas', text: 'Haga una foto de una carta o comparta un PDF desde otra app. Su ordenador la lee, incluido el texto de las fotos. Las fotos se eliminan del teléfono después de enviarlas.' },
      { icon: 'calendar', title: 'Plazos', text: 'Vencidos, hoy, esta semana, más adelante. «Hecho» marca un plazo en el ordenador; un widget en la pantalla de inicio muestra los tres siguientes.' },
      { icon: 'mic', title: 'Dictado', text: 'Mantenga pulsado el botón del micrófono y hable. Lo transcribe el modelo de voz de su ordenador, no un servicio en línea.' },
      { icon: 'pc', title: 'Este PC', text: 'Conexión, versión, modelo de IA, copia de seguridad y protección de un vistazo. Con el permiso más alto (3/3): iniciar una copia de seguridad o pasar StarkLLM al nivel «Sin conexión», confirmándolo con su huella.' },
      { icon: 'lock', title: 'Bloqueo de la app', text: 'Huella al abrir la app. Mientras está activado, no se pueden hacer capturas de pantalla y la app no muestra vista previa en las aplicaciones recientes.' },
    ],
  },
  pair: {
    h2: 'Vinculado en tres pasos, en casa',
    steps: [
      { t: 'Actívelo', v: 'En el ordenador, abra Ajustes › Teléfono y active la conexión con el teléfono. Está desactivada por defecto.' },
      { t: 'Muestre el código QR', v: 'El código es válido durante 5 minutos y solo funciona una vez.' },
      { t: 'Escanéelo con la app', v: 'El teléfono recuerda el certificado del ordenador y, a partir de entonces, solo se comunica con ese ordenador.' },
    ],
    note: 'La vinculación solo funciona en casa, nunca a través del relé. Un mismo teléfono se puede vincular con varios ordenadores, y Ajustes › Teléfono en el ordenador enumera cada teléfono con «Quitar».',
  },
  connects: { h2: 'Cómo se conecta', levelsH: 'Para cada teléfono, usted elige qué puede hacer' },
  relay: {
    h2: 'Lo que ve el relé, y lo que no',
    lede: 'Fuera de casa, el teléfono y su ordenador se encuentran en el relé de StarkLLM. Primero se intenta una conexión directa, y el relé es el respaldo. En ambos casos el cifrado va desde el teléfono hasta su ordenador, así que el relé solo transmite bytes.',
    cols: ['El relé ve', 'El relé nunca ve', 'El relé guarda'],
    sees: ['Para qué ordenador es una conexión (un identificador aleatorio)', 'Cuándo se establece una conexión', 'Cuántos datos circulan', 'Las direcciones IP del teléfono y del ordenador (se usan solo contra el abuso y no se guardan)'],
    never: ['Sus preguntas y respuestas', 'Sus documentos y fotos', 'El token del dispositivo ni su cuenta'],
    keeps: ['Un identificador aleatorio por ordenador', 'Un hash del secreto del ordenador', 'Ningún contenido ni registro de contenido'],
  },
  limits: {
    h2: 'Conviene saber',
    items: [
      'La app es una vista previa. La app para iPhone llegará pronto.',
      'Fuera de casa solo funciona mientras el ordenador está encendido, StarkLLM está en marcha y el interruptor de privacidad está en «Conectado».',
      'Fuera de casa se intenta primero una conexión directa cifrada, y el relé es el respaldo. Una conexión directa depende de las redes y no siempre es posible.',
      'Una pregunta desde el teléfono se responde en su ordenador sin búsqueda web y sin modelos en la nube, también fuera de casa.',
      'Android 10 o posterior. La app no tiene analítica ni servicio de informes de errores, y no usa los servicios en segundo plano de Google (Google Play Services).',
    ],
  },
  play: { h2: 'Cómo obtener la app para Android', text: 'La app para Android está en Google Play en fase de prueba. Envíe su dirección de correo electrónico a info@starkllm.com para recibir el enlace.' },
  shots: { pc: '12-settings-phone', phone: 'phone-01-chat' },
};
