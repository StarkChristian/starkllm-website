// StarkLLM 2.10 (es): news pill, manual section, help note, three new help problems and feature points, written from
// the merged changes since 2.9.2 and the app's own help (frontend/help/en), and the changelog entry
// (title, notes) from the release notes (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.10.0 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novedades de la 2.10",
  "pill": "Hable con StarkLLM, traduzca cartas, rellene formularios",
  "title": "Hable con StarkLLM, vuelva atrás en un chat y un cuadro de mensaje que pregunta antes",
  "notes": "- **Hablar.** Mantenga pulsado un botón, hable y escuche la respuesta. StarkLLM escribe lo que usted ha dicho, lo muestra un momento para que pueda cancelar y lee la respuesta en voz alta mientras se escribe. Puede detener la voz hablando. Al principio StarkLLM dice que es una IA, y el panel muestra «Voz de ordenador» mientras habla. Hablar lee la misma respuesta que el chat, con cada número tal como está escrito. También funciona con teclado y con lector de pantalla. La voz funciona en su ordenador.\n- **Volver atrás en un chat.** «Volver hasta aquí» lleva los mensajes posteriores a la papelera, y «Deshacer» los recupera. «Chat nuevo desde aquí» copia el chat hasta un mensaje y sigue desde ahí.\n- **Chat temporal.** Un chat que no se guarda. No aparece en ninguna lista, búsqueda ni copia de seguridad, nunca lee ni escribe en la memoria y se elimina definitivamente cuando lo cierra.\n- **Una contraseña en el chat.** Cuando un mensaje contiene una contraseña, un PIN, un código o un número de tarjeta, el cuadro de mensaje pregunta antes de enviarlo. «Recordar esto» pregunta antes de guardar un texto así. Un IBAN no detiene un mensaje y nunca se guarda en la memoria.\n- **Escanear desde un escáner de red.** StarkLLM encuentra un escáner en su red doméstica (eSCL), lo comprueba y escanea una carta directamente a la bandeja de entrada. Un escáner guardado se puede quitar. Varias páginas forman un solo PDF. Los textos del escáner son más sencillos, en todos los idiomas.\n- **Teléfono: una carta de varias páginas.** El ordenador puede convertir las fotos de una carta en un solo PDF. Las aplicaciones para el teléfono lo usarán en una versión posterior.\n- **Teléfono: la carta correcta.** Una pregunta desde el teléfono se responde a partir de la carta que acaba de enviar o mostrar, no de otra. Esto también vale cuando adjunta una carta en un chat o la fotografía allí, y cuando llegan varias cartas nuevas a la vez.\n- **Teléfono: más.** El teléfono muestra los plazos y avisos de los próximos 30 días, y los recordatorios llegan también cuando el ordenador está apagado. Un teléfono nuevo solo se vincula después de que usted pulse «Permitir» en el ordenador, y el teléfono y el ordenador muestran las mismas seis cifras. El certificado del ordenador se renueva sin volver a vincular. Fuera de casa, «No disponible» aparece en menos de 15 segundos y dice por qué.\n- **Hablar: un micrófono sin sonido.** Si el micrófono no se abre o no da sonido, Hablar ahora termina el turno con un mensaje en lugar de esperar. Si usted soltó el botón antes de que el micrófono estuviera abierto, el panel dice por qué.\n- **Hablar: un modelo de voz con muchos errores.** Antes de su primer turno, Hablar avisa cuando el modelo de voz comete muchos errores en su idioma (persa, árabe y ahora hindi). Un modelo mejor está a un clic (**Descargar**). Solo se descarga si usted dice que sí.\n- **Teléfono: escanear el código.** La cámara de Android lee el código de vinculación con más facilidad, y tras 10 segundos sin resultado la aplicación dice qué probar: bajar el brillo de la pantalla del ordenador, o cerrar la cámara y pegar el enlace. Si el ordenador no aceptó el teléfono, **Escanear de nuevo** abre otra vez la cámara. La cámara se abre solo cuando usted toca, no por sí sola.\n- **Teléfono: la cámara del iPhone para el código.** La cámara del iPhone enfoca el centro de la imagen, amplía un poco para que no haga falta acercar tanto el teléfono y mide la luz sobre el código. Tras 10 segundos sin resultado, la página dice qué probar: mostrar el código entero, a unos 30 cm de distancia, bajar el brillo de la pantalla del ordenador o pegar el enlace.\n- **Avisos antes de los plazos.** La página de inicio muestra una tarjeta por cada plazo, con un botón «Listo». StarkLLM también avisa del último día para cancelar un contrato y cuenta los días laborables antes de la última etapa. Puede volver a activar los avisos de una carta desde la lista de plazos.\n- **Un calendario de plazos.** Los plazos se pueden ver como lista o como calendario. El calendario llega hasta dos meses atrás. En persa se usa el calendario solar de la Hégira.\n- **Arreglos en «Recordar esto».** Un recuerdo guardado conserva el espacio de trabajo y el chat de su mensaje, también cuando abre otro chat antes de guardarlo. Cuando la memoria está desactivada, «Recordar esto» lo dice y ofrece activarla. En un espacio de trabajo nuevo, la memoria está desactivada hasta que usted la active.\n- **Tiques y fechas.** Un tique que está solo en un escáner se lee una segunda vez con un ligero realce del contraste, y StarkLLM encuentra en él muchos más datos. Una fecha que empieza por el año y no tiene un mes en el medio, como 1305/21/06, se señala como difícil de leer. Las líneas junto a un logotipo macizo se leen, así que el remitente ya no se pierde. Las pruebas de lectura incluyen más cartas en francés, español, italiano, chino y japonés, y tiques de tiendas.\n- **Respuestas más rápidas en ordenadores pequeños.** Un ordenador pequeño mantiene cargado el modelo de chat entre preguntas, hace una sola búsqueda por pregunta para documentos, recuerdos y chats anteriores, y reutiliza el chat para las peticiones secundarias. El resumen del chat se hace antes de la respuesta. Muchas peticiones a la vez ya no esperan unas a otras. Si un modelo no dice nada durante diez minutos mientras se carga, la página se detiene y lo dice.\n- **El modelo que conviene a su idioma.** StarkLLM responde con el modelo de IA de su ordenador que mejor escribe el idioma de su mensaje. Solo elige entre modelos que ya están ahí y no descarga nada. Un interruptor en los ajustes lo desactiva, y un modelo que usted haya elegido se mantiene. Un consejo que aparece una sola vez nombra un modelo mejor que no está instalado. Las instalaciones nuevas en ordenadores pequeños reciben un modelo que escribe mejor el árabe y el japonés.\n- **Traducir una carta.** El original y una traducción en palabras sencillas aparecen uno al lado del otro. StarkLLM comprueba los importes, las fechas y los nombres en cada párrafo.\n- **Formularios PDF.** StarkLLM muestra las casillas de un formulario PDF y explica «¿Qué pongo aquí?». Los datos que conoce rellenan las casillas, y puede imprimir el formulario rellenado.\n- **Bloquear StarkLLM.** La aplicación puede pedir Windows Hello (Touch ID en un Mac) al iniciarse y después de que usted se haya ausentado. Está desactivado de forma predeterminada. Si no se puede usar Windows Hello de ninguna manera (porque se ha quitado, está desactivado o no funciona), la página de bloqueo dice que StarkLLM también se abre después de que usted bloquee el ordenador (tecla Windows + L) y vuelva a iniciar sesión en Windows.\n- **Idiomas nuevos.** Ruso, hindi e indonesio, en la aplicación, en la ayuda y en Android. Android también habla el portugués de Portugal, y diez textos que todavía mostraban palabras brasileñas están ahora en portugués de Portugal.\n- **Decir «ordenador», no «PC».** La aplicación, las aplicaciones para el teléfono y la ayuda ahora dicen «ordenador». La línea sobre privacidad dice: «StarkLLM no envía nada salvo que usted active una función en línea».\n- **Notificar esta respuesta.** Puede notificar una respuesta desde el ordenador y desde Android. El informe se queda en el ordenador.\n- **Ayuda.** «¿Qué más puedo hacer?» en el centro de ayuda lleva a las tareas web, a n8n y a su teléfono. Nuevas páginas de ayuda sobre Hablar, el teclado y el lector de pantalla, los formularios, la memoria, el chat temporal, el escaneo, las preguntas del terminal y las versiones de n8n. Una página, «Novedades de StarkLLM 2.10», enumera los cambios en palabras sencillas.\n- **Conexiones.** Una página con una lista revisada: cada entrada muestra sus plataformas. Paperless-ngx, Nextcloud y Hora son nuevas, y se pueden instalar MarkItDown y Docling. Una herramienta solo recibe los archivos de las carpetas que usted eligió. Cada instalación le pregunta antes. Un Nextcloud en internet necesita https.\n- **Preguntas antes de los pasos.** Las tareas web y las herramientas usan una misma tarjeta de confirmación para los pasos con riesgo. La pregunta sobre un comando de terminal muestra el propio comando, sus partes y los caracteres ocultos. «Permitir para esta tarea» solo se ofrece para comandos que únicamente miran un proyecto de Git. Las tareas web tienen más cuidado con las páginas web.\n- **n8n.** StarkLLM le pide que use una versión actual de n8n y que la mantenga al día.\n- **Mejores respuestas.** Una respuesta que sale mal recibe un intento más, dirigido al fallo. Una respuesta sobre una carta de estafa nunca aconseja lo que la carta pide. Un importe sale solo de la carta por la que preguntó, y el nombre corto de un organismo encuentra su nombre completo. Los importes siguen el idioma de la aplicación. Una opinión sobre StarkLLM se responde a partir de sus propios datos, sin buscar en la web. Las palabras del asunto en persa y árabe dan nombre a la carta.\n- **Chats largos.** Sus instrucciones permanentes se quedan en segundo plano y no se repiten en las respuestas.\n- **Fechas en ruso e hindi.** Las cartas en ruso e hindi se leen con el día primero, como en la mayor parte de Europa.\n- **Un fallo durante una actualización.** Si el ordenador se detiene en plena escritura, StarkLLM arranca igualmente después. La copia de sus datos que se hace antes de una actualización se escribe primero con un nombre provisional, así que una copia interrumpida nunca parece una copia terminada.\n- **Un inicio más rápido.** El motor de StarkLLM arranca unos 3,5 segundos antes, porque sus comprobaciones más grandes para las cartas de estafa solo se preparan cuando la primera carta las necesita.\n- **Base de datos ocupada.** Cuando otra parte de StarkLLM está guardando, una petición ahora espera hasta 30 segundos en lugar de fallar a los 5.\n- **Mac: sin bloqueos.** Una pregunta de macOS sobre el llavero ya no bloquea StarkLLM.\n- **Mac: los teléfonos siguen vinculados.** Si la pregunta del llavero aún no se ha respondido, o usted responde «No permitir», StarkLLM conserva el certificado de la conexión con el teléfono. Sus teléfonos siguen vinculados y no hay que volver a vincularlos.\n- **Eliminar para siempre.** Los datos que usted elimina para siempre se sobrescriben en la base de datos, no solo se marcan como libres. El primer inicio después de la actualización reescribe la base de datos una vez, después de hacer una copia y solo cuando hay suficiente espacio libre en el disco. La pantalla de inicio lo dice, y puede tardar unos minutos. En un espacio de trabajo compartido, la actividad muestra «un documento eliminado» en lugar del nombre de un documento que usted eliminó para siempre. Si la reescritura falla, por ejemplo porque no hay espacio, se intenta una vez más una semana después y no en cada inicio, y la copia que se hace para ella nunca sustituye a la copia hecha antes de una actualización.\n- **29 de febrero.** Una frase sobre el 29 de febrero sin año, por ejemplo sobre los años bisiestos, ya no recibe una línea de corrección equivocada.\n- **Hablar: las primeras palabras se conservan.** Cuando usted habla por encima de la voz, las primeras palabras que dice ya no se pierden: se envían con el resto de su turno.\n- **Hablar: la pausa.** «Enviar cuando deje de hablar» espera 1,2 segundos de silencio en todos los idiomas, así que una pausa para pensar ya no envía su turno demasiado pronto.\n- **Formularios PDF: sus casillas se conservan.** Los valores que usted ha escrito se conservan cuando usa «Volver a las casillas» y regresa. «Guardar copia rellenada» responde enseguida, incluso en un ordenador lento.\n- **Teléfono: el código se lee mejor.** El código de vinculación en Ajustes → Teléfono es más grande y está sobre un borde blanco, incluso con el tema oscuro.\n- **Teléfono: fuera y de vuelta.** Una aplicación abierta en el teléfono nota en unos 15 segundos que el ordenador se ha ido o ha vuelto. Si el ordenador quitó el teléfono, la aplicación dice que ya no está vinculado.\n- **Teléfono: un documento en un chat.** En Android, un documento que usted adjunta en un chat aparece como una pequeña etiqueta encima del cuadro de mensaje hasta que llega la respuesta. En el iPhone va con su siguiente pregunta, como en Android.\n- **iPhone: textos revisados.** Se han corregido 26 textos de la aplicación para iPhone en español, francés, italiano, turco, árabe, persa, chino y japonés, por ejemplo nombres de botones y ajustes que no coincidían con los de la aplicación.\n- **iPhone: VoiceOver y texto grande.** VoiceOver lee el mes de una fecha como una palabra. Con texto grande, Lucy y el punto de un plazo crecen, y los títulos de los chats no se cortan.\n- **Notificar esta respuesta, en el teléfono.** Una notificación hecha o retirada en el teléfono aparece en unos 20 segundos en el chat que está abierto en el ordenador.\n- **Menús.** Los menús debajo de la primera respuesta quedan por encima de los botones que están junto al chat.\n- **El registro no nombra documentos.** El registro del motor nombra un documento solo con un número, no por su nombre. El registro del motor sin Docker conserva solo sus tres últimos arranques.\n- **Ordenadores pequeños: el resumen espera.** En un ordenador pequeño, el resumen de un chat largo se hace cuando el chat está tranquilo, así que ya no compite con su siguiente pregunta.\n- **Ruso, hindi e indonesio: el cuadro de mensaje pregunta antes.** La comprobación que se hace antes de enviar o guardar un PIN, un código de un solo uso o una contraseña ahora conoce las palabras para ellos en ruso, hindi e indonesio.\n- **Teléfono: una red pública.** Cuando Windows marca su red doméstica como «Pública», Ajustes → Teléfono ofrece un botón que abre la configuración de red de Windows. StarkLLM no cambia nada allí por sí mismo.\n- **Android: más fácil de tocar.** Cada botón de la aplicación para Android tiene al menos 48 dp para tocar, también cuando la pantalla está ampliada. El aspecto sigue como estaba.\n- **Teléfono: fotos de una carta.** El ordenador ya no rechaza una carta con varias fotos enviada desde el teléfono cuando la conexión con el teléfono la deja pasar.\n- **Escáner: páginas PDF.** Las páginas de un PDF que vienen de un escáner se leen de una en una y con un tamaño limitado, y una sesión admite solo tantas páginas como permite. Un PDF dañado da un error del escáner en lugar de un cierre inesperado.\n- **Voz.** La biblioteca de audio del motor queda fijada en la versión que funciona con el modelo de voz, así que una versión más nueva ya no puede dejar la voz sin funcionar.\n- **El cuidado diario de sus datos.** StarkLLM copia una base de datos antigua antes de que esta versión la cambie. Una prueba de la copia de seguridad comprueba con exactitud los datos de búsqueda guardados. Nunca hay un segundo motor sobre los mismos datos. El icono de la bandeja del sistema dice que «Confidencial» no envía documentos fuera.\n- **Código fuente de las partes GPL.** Las versiones exactas, la oferta por escrito y los archivos fuente vienen con cada versión.\n- **Temas.** El contraste de cada tema se comprueba tal como se dibuja y se corrige donde era bajo.\n- Muchas correcciones más pequeñas.\n\nSus documentos y chats se quedan como están.",
  "manual": {
    "nav": "Novedades de la 2.10",
    "h2": "Novedades de la 2.10",
    "intro": "Con StarkLLM 2.10 puede hablar con StarkLLM y escuchar la respuesta, leer una carta al lado de su traducción a su idioma, recibir ayuda con un formulario PDF y escanear una carta directamente a la bandeja de entrada. Todo lo nuevo de la 2.9 (más abajo) sigue incluido.",
    "list": "- **Hablar.** Mantenga pulsado un botón, hable y escuche la respuesta. Su voz se pasa a texto en su ordenador y no se guarda. StarkLLM siempre dice que su voz es una voz de IA.\n- **Traducir una carta.** En la vista previa, **Traducir** muestra la carta y una traducción en palabras sencillas una al lado de la otra, párrafo por párrafo. Solo traduce un modelo que está en su ordenador. Vale el original.\n- **Formularios PDF.** StarkLLM enumera las casillas de un formulario y explica cada una con **¿Qué pongo aquí?**. **Rellenar** propone solo lo que sabe por su memoria y dice de dónde viene. Después guarde o imprima el formulario.\n- **Escanear una carta.** En la **Bandeja de entrada**, un escáner de su red doméstica escanea directamente a StarkLLM. Todas las páginas forman un solo PDF.\n- **Chat temporal.** Un chat que no se guarda ni se recuerda. Desaparece cuando lo cierra.\n- **Volver atrás en un chat.** **Volver hasta aquí** quita los mensajes posteriores, y **Chat nuevo desde aquí** empieza un chat nuevo en ese punto. Los mensajes quitados van a la papelera.\n- **Bloquear StarkLLM con Windows Hello.** Desactivado de forma predeterminada. Mientras StarkLLM está bloqueado, sus chats permanecen ocultos y su teléfono no puede usarlo.\n- **Plazos como calendario.** Los plazos se pueden ver como lista o como calendario, en persa con el calendario persa.\n- **Una pregunta antes de enviar secretos.** Cuando un mensaje parece una contraseña, un PIN, un código, un número de tarjeta o un IBAN, StarkLLM pregunta antes de enviarlo."
  },
  "help": "Novedades de la 2.10: Hablar, traducir una carta, formularios PDF, el botón de escanear en la bandeja de entrada, el chat temporal y el bloqueo con Windows Hello. El centro de ayuda de la aplicación (F1) explica cada una de estas funciones. Su página «Novedades de StarkLLM 2.10» enumera los cambios en palabras sencillas.",
  "problems": {
    "h": "Novedades de la 2.10",
    "items": [
      {
        "q": "29. Hablar no me oye, o no oigo ninguna respuesta",
        "cause": "Hablar necesita el micrófono, un modelo de voz en su ordenador y una voz para el idioma de la respuesta. Sin una voz para ese idioma, la respuesta solo se escribe.",
        "fix": [
          "Permita el micrófono para StarkLLM en la configuración de Windows (Privacidad > Micrófono) o, en un Mac, en los Ajustes del Sistema (Privacidad y seguridad > Micrófono).",
          "Mantenga pulsado el botón todo el tiempo que hable, o active «Tocar para empezar y terminar». Una pulsación demasiado corta se ignora.",
          "Compruebe que «Leer las respuestas en voz alta» está activado. Añada una voz en Ajustes > Apariencia e idioma > Idiomas.",
          "Si la voz se interrumpe a sí misma, use auriculares o desactive «Interrumpir hablando»."
        ]
      },
      {
        "q": "30. «No se encontró ningún escáner»",
        "cause": "El escáner y el ordenador deben estar en la misma red doméstica, y el interruptor de privacidad debe estar en «Conectado». Algunos escáneres no responden a la búsqueda.",
        "fix": [
          "Encienda el escáner y actívelo. Compruebe que no está en una red de invitados.",
          "Ponga el interruptor de privacidad de arriba en «Conectado».",
          "Escriba la dirección del escáner (por ejemplo 192.168.1.40) y elija «Añadir escáner». La dirección está en la pantalla del escáner o en la lista de dispositivos de su router.",
          "Si su escáner no puede escanear por la red, haga que guarde en una carpeta y añada esa carpeta en Ajustes > Documentos y cartas > Cartas desde una carpeta."
        ]
      },
      {
        "q": "31. «Para traducir hace falta un modelo que funcione en este ordenador»",
        "cause": "StarkLLM traduce una carta solo con un modelo de IA en su ordenador, nunca con un modelo en la nube.",
        "fix": [
          "Elija en el Centro de modelos un modelo que funcione en este ordenador y vuelva a pulsar «Traducir».",
          "Una carta muy larga se traduce por partes. «Detener» la interrumpe; lo ya traducido se queda."
        ]
      }
    ]
  },
  "features": {
    "documents": [
      {
        "k": "Traducir una carta",
        "v": "Pulse «Traducir» en la vista previa: la carta y una traducción en palabras sencillas aparecen una al lado de la otra, párrafo por párrafo. Los importes, las fechas y los IBAN se comparan con el original. Solo traduce un modelo que está en su ordenador, y vale el original."
      },
      {
        "k": "Formularios PDF",
        "v": "StarkLLM enumera las casillas de un formulario PDF y explica cada una en palabras sencillas con «¿Qué pongo aquí?». «Rellenar» propone solo lo que sabe por su memoria y dice de dónde viene. Los números fiscales, de identidad y de banco los escribe usted. Lo que usted ha escrito se conserva cuando vuelve a las casillas. Después guarde o imprima el formulario."
      },
      {
        "k": "Volver atrás en un chat",
        "v": "«Volver hasta aquí» quita de un chat los mensajes posteriores, y «Chat nuevo desde aquí» empieza un chat nuevo en ese punto. Los mensajes quitados van a la papelera y se pueden recuperar."
      },
      {
        "k": "Eliminar para siempre",
        "v": "Los datos que usted elimina para siempre se sobrescriben en la base de datos, no solo se marcan como libres. El primer inicio después de la actualización reescribe la base de datos una vez, después de hacer una copia y solo cuando hay suficiente espacio libre en el disco. Puede tardar unos minutos."
      }
    ],
    "privacy-switch": [
      {
        "k": "Chat temporal",
        "v": "Para una pregunta de la que no debe quedar nada: un chat temporal no se guarda, no se recuerda y no aparece en la búsqueda. Desaparece cuando lo cierra."
      },
      {
        "k": "Bloqueo con Windows Hello",
        "v": "Desactivado de forma predeterminada. StarkLLM pide Windows Hello al iniciarse y después de una ausencia. Hasta entonces, sus chats permanecen ocultos y su teléfono no puede usar StarkLLM. El bloqueo oculta StarkLLM; no cifra nada. Si no se puede usar Windows Hello de ninguna manera, StarkLLM también se abre después de que usted bloquee el ordenador (tecla Windows + L) y vuelva a iniciar sesión en Windows."
      }
    ],
    "inbox": [
      {
        "k": "Plazos como calendario",
        "v": "Vea los plazos como lista o como calendario. En persa, el calendario usa los meses persas."
      },
      {
        "k": "Una tarjeta por cada plazo",
        "v": "La página de inicio muestra una tarjeta por cada plazo que se acerca, con un botón «Listo»."
      }
    ],
    "safety": [
      {
        "k": "Una pregunta antes de enviar secretos",
        "v": "Cuando un mensaje parece una contraseña, un PIN, un código, un número de tarjeta o un IBAN, StarkLLM pregunta antes de enviarlo."
      }
    ],
    "scans": [
      {
        "k": "Escanear una carta",
        "v": "En la Bandeja de entrada, un escáner de su red doméstica escanea directamente a StarkLLM, sin instalar ningún controlador. Todas las páginas forman un solo PDF. El interruptor de privacidad debe estar en «Conectado», y las páginas van solo del escáner a su ordenador."
      }
    ],
    "voice": [
      {
        "k": "Hablar",
        "v": "Mantenga pulsado un botón, hable y escuche la respuesta. Su voz se pasa a texto en su ordenador y no se guarda. Puede detener la voz con Esc o hablando. StarkLLM siempre dice que su voz es una voz de IA, no de una persona."
      },
      {
        "k": "Hablar a su manera",
        "v": "Mantenga pulsado el botón o la barra espaciadora, o toque una vez para empezar y otra para enviar. «Enviar cuando deje de hablar» y «Confirmar siempre antes de enviar» están en los ajustes de la conversación por voz. Hablar funciona con el teclado y con un lector de pantalla."
      },
      {
        "k": "La respuesta tal como está escrita",
        "v": "Hablar lee la misma respuesta que el chat, con cada importe, fecha y número tal como está escrito. Un IBAN se lee en grupos de cuatro. Una respuesta larga se detiene en un buen punto, y «Leer el resto» sigue."
      },
      {
        "k": "Siempre una voz de ordenador",
        "v": "Al empezar, Hablar dice que es una voz de IA, y el panel muestra «Voz de ordenador» mientras habla. Si el micrófono no da sonido, Hablar termina el turno con un mensaje. Estos avisos no se pueden desactivar."
      }
    ]
  },
  "phone": {
    "h2": "Novedades en el teléfono con la 2.10",
    "items": [
      {
        "icon": "key",
        "title": "Una vinculación que usted permite",
        "text": "El teléfono y el ordenador muestran las mismas seis cifras, y un teléfono solo se vincula después de que usted pulse «Permitir» en el ordenador. El código en el ordenador es más grande y está sobre un borde blanco, y la cámara se abre solo cuando usted toca. Si la cámara no lee el código en 10 segundos, la aplicación dice qué probar."
      },
      {
        "icon": "calendar",
        "title": "Recordatorios con el ordenador apagado",
        "text": "El teléfono guarda los plazos y avisos de los próximos 30 días, así que los recordatorios llegan aunque el ordenador esté apagado. No se usa ninguna cuenta en la nube."
      },
      {
        "icon": "doc",
        "title": "La carta correcta",
        "text": "Una pregunta desde el teléfono se responde a partir de la carta que acaba de enviar o mostrar, también cuando fotografía una carta dentro de un chat."
      },
      {
        "icon": "home",
        "title": "Claro cuando no puede conectarse",
        "text": "Fuera de casa, la aplicación muestra «No disponible» en menos de 15 segundos y dice por qué, y nota igual de rápido cuando el ordenador ha vuelto. Si el ordenador quitó el teléfono, la aplicación lo dice. El ordenador renueva su certificado sin volver a vincular."
      },
      {
        "icon": "chat",
        "title": "Un documento en un chat",
        "text": "Un documento que usted adjunta en un chat va con su siguiente pregunta, en Android y en el iPhone. Una notificación sobre una respuesta hecha en el teléfono aparece en el ordenador en unos 20 segundos."
      },
      {
        "icon": "phone",
        "title": "iPhone: VoiceOver y texto grande",
        "text": "VoiceOver lee el mes de una fecha como una palabra. Con texto grande, Lucy y el punto de un plazo crecen, y los títulos de los chats no se cortan."
      },
      {
        "icon": "globe",
        "title": "Más idiomas",
        "text": "La aplicación para Android ahora también habla ruso, hindi, indonesio y el portugués de Portugal."
      }
    ],
    "pairNote": "Desde la 2.10, el teléfono y el ordenador muestran después las mismas seis cifras. Si coinciden, pulse «Permitir» en el ordenador."
  }
};
