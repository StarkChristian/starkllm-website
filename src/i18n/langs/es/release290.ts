// StarkLLM 2.9.0 (es): news pill, changelog entry and manual section, written from the release notes of the app
// (RELEASE_NOTES.md) in a shorter form, and the words of the first Mac version (`mac`, src/i18n/release290.ts).
// Nothing of it shows before the GitHub release is 2.9.0 or newer (src/i18n/release281.ts); the Mac download and the
// Mac requirements show only when that release has the Mac disk image.
export default {
  "tag": "Novedades de 2.9.0",
  "pill": "StarkLLM para Mac, portugués, tablas de los PDF",
  "title": "StarkLLM para Mac, portugués, tablas de los PDF, fechas que se calculan",
  "notes": "- **StarkLLM para Mac.** La primera versión para Mac con chip de Apple. Vea «StarkLLM para Mac» más abajo.\n- **Portugués.** La aplicación, su ayuda y el instalador hablan ahora portugués. Es el undécimo idioma.\n- **Tablas en los PDF.** Una tabla con líneas en un PDF se puede ver como tabla y guardar como archivo CSV o Excel. La respuesta indica la celda de la que procede, por ejemplo «tabla 1, B2». Un PDF que añadió antes de esta versión debe leerse de nuevo primero.\n- **Las fechas se calculan, no se adivinan.** Los días entre dos fechas, los días que faltan hasta una fecha, los días hábiles y las fechas del calendario persa los calcula el programa, no el modelo de IA.\n- **Ordenadores lentos.** Una respuesta que tarda demasiado ya no se pierde: lo escrito se conserva, y StarkLLM le dice qué puede hacer.\n- **PC pequeños.** Las respuestas sobre sus documentos llegan antes en un PC con poca memoria y sin tarjeta gráfica.\n- **Las conversaciones largas en persa, árabe y otras escrituras** conservan los datos del principio.\n- **Una carta, una respuesta.** Una pregunta sobre «esta carta» se responde solo con esa carta, no con otras cartas del espacio de trabajo.\n- **Botones que se explican solos.** Señale un botón del cuadro de mensaje, o manténgalo pulsado, y dice para qué sirve.\n- **Correos guardados.** Un archivo .eml se puede añadir como documento. También se leen sus adjuntos.\n- **Lo que StarkLLM sabe de usted.** Puede verlo, cambiarlo y borrarlo, y activar o desactivar la memoria en cada espacio de trabajo. StarkLLM pregunta antes de guardar algo de una conversación.\n- **Tamaño del texto y tipos de letra.** Texto del 85 al 200 por ciento y varios tipos de letra. Uno de ellos se lee mejor con dislexia.\n- **Los ajustes en diez páginas claras,** con una papelera para lo borrado.\n- **Voces.** Dictado en sus propios idiomas y lectura en voz alta con una voz para cada idioma.\n- **¿Es falsa esta carta?** La pregunta de si una carta es phishing o falsa recibe la comprobación de estafa en todos los idiomas.\n- **Copia de seguridad.** Un espacio de trabajo que abre mientras se hace una copia de seguridad ya no estropea la copia.\n- **Chats largos.** Una respuesta que daba vueltas y se detuvo ya no se copia en las respuestas siguientes.\n- **Modelos sin censura.** El Centro de modelos tiene una sección propia y cerrada para modelos a los que otras personas les quitaron las negativas. Cada tarjeta indica el autor, la licencia y nuestra propia prueba. Nunca se eligen solos: usted abre la sección y decide. No los hace StarkLLM, y usted es responsable de lo que haga con sus respuestas. Se ofrecen para PC con una tarjeta gráfica de 8 GB o más.\n- **Modelos en la nube.** Un modelo que funciona en los servidores de Ollama lleva la marca «Nube», y sus respuestas dicen qué modelo las escribió.\n- **Sus propios modelos.** Un modelo que usted creó con Ollama nunca se convierte por sí solo en el modelo de chat. Puede seguir eligiéndolo en el Centro de modelos.\n- **Una etiqueta arriba** muestra si StarkLLM está «Conectado», «Sin conexión» o «Confidencial».\n- **Pronto: instalar con winget y Homebrew.** Tras la publicación, StarkLLM también se podrá instalar desde el terminal: con winget en Windows y con Homebrew en el Mac.\n- Más mejoras de seguridad y muchas correcciones pequeñas.\n\n### StarkLLM para Mac (primera versión)\n\n- **Necesita:** un Mac con chip de Apple (M1 o posterior), macOS 15 o posterior, 8 GB de memoria (mejor 16 GB o más), 15 GB de espacio libre y [Ollama](https://ollama.com), que ejecuta los modelos de IA. Los Mac con Intel no son compatibles.\n- **Instalación:** abra el archivo .dmg y arrastre StarkLLM a Aplicaciones. La aplicación está firmada y comprobada por Apple.\n- **Los Mac con menos de 20 GB de memoria** reciben el modelo de IA más pequeño en una instalación nueva.\n- **Todavía no en el Mac:** las tareas web en la ventana de navegador propia de StarkLLM, el terminal, las conexiones que inician un programa, la grabación del sonido del Mac en una reunión y la instalación automática de actualizaciones. StarkLLM le avisa de una versión nueva y abre la página de descarga.\n\n### La app de Android\n\n- **Portugués.** La app de Android también habla portugués.\n- **Tabletas.** En una ventana ancha, la lista de chats y el chat abierto aparecen uno al lado del otro. En persa y en árabe, la lista está a la derecha.\n- **Idioma.** Al cambiar el idioma, cambia toda la app a la vez. El idioma se puede elegir antes de vincular el teléfono con el PC.\n- **Lo que ha escrito se conserva** al girar la tableta y cuando Android ha cerrado la app en segundo plano.\n- **Una nueva página de chat y de inicio.** La app dice con claridad si puede llegar al PC, y también se abre sin él.\n\nLas respuestas dependen del modelo de IA y aún pueden ser erróneas: compruebe en la carta una fecha o un importe importante.\n\nSus documentos, conversaciones e índice de búsqueda se quedan como están.",
  "manual": {
    "nav": "Novedades de 2.9.0",
    "h2": "Novedades de 2.9.0",
    "intro": "Con StarkLLM 2.9.0 hay una primera versión para Mac con chip de Apple, la aplicación habla portugués, las tablas de los PDF se pueden ver y guardar, y las fechas las calcula el programa en lugar del modelo de IA. Todo lo nuevo de 2.8.4 (abajo) sigue incluido."
  },
  "mac": {
    "was": "Mac: próximamente. La versión para Mac está en sus últimas pruebas y se publicará pronto, firmada con nuestro certificado de desarrollador de Apple.",
    "now": "Mac: chip de Apple (M1 o posterior) con macOS 15 o posterior. Los Mac con Intel no son compatibles.",
    "lede": "Gratis para Windows 10 y 11 y para Mac con chip de Apple. Sus documentos se quedan en su ordenador.",
    "button": "Descargar v{v} para Mac (.dmg)",
    "h": "StarkLLM para Mac (primera versión)",
    "os": "macOS {v} o posterior",
    "chip": [
      "Procesador",
      "Chip de Apple (M1 o posterior). Los Mac con Intel no son compatibles."
    ],
    "ollama": [
      "También hace falta",
      "Ollama, que ejecuta los modelos de IA (ollama.com)"
    ],
    "install": "Instalación en el Mac: abra el archivo .dmg y arrastre StarkLLM a Aplicaciones. La aplicación está firmada y comprobada por Apple.",
    "notYet": "Todavía no en el Mac: las tareas web en la ventana de navegador propia de StarkLLM, el terminal, las conexiones que inician un programa, la grabación del sonido del Mac en una reunión y la instalación automática de actualizaciones. StarkLLM le avisa de una versión nueva y abre la página de descarga.",
    "size": "Tamaño del archivo para Mac",
    "file": "imagen de disco para Mac",
    "verify": "Compruébelo en Terminal en el Mac:",
    "terminal": "En el Mac, instale StarkLLM con el archivo .dmg de la página de descarga.",
    "desc": "Descargue StarkLLM {v} para Windows y Mac: un asistente de IA gratuito y de código abierto que responde a partir de sus documentos. Instalador, SHA-256.",
    "winButton": "Descargar v{v} para Windows (.exe)",
    "termText": "Una línea en Terminal descarga la última versión desde GitHub, comprueba su suma SHA-256, su firma de Apple y que Apple la ha revisado, y solo entonces copia StarkLLM a Aplicaciones.",
    "swap": [
      [
        "Windows 10 y 11, 64 bits.",
        "Windows y Mac."
      ],
      [
        "· Windows 10 y 11 ·",
        "· Windows y Mac ·"
      ]
    ],
    "featuresNote": "Las tareas web y el terminal todavía no están en el Mac.",
    "metaSwap": [
      "PC con Windows",
      "PC con Windows o en su Mac"
    ],
    "faqQ": "¿Hay una versión para Mac?",
    "heroMac": "Descargar para Mac",
    "heroAny": "Descargar gratis",
    "metaMac": "Mac con chip de Apple"
  }
};
