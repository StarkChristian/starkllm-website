// StarkLLM 2.8.2 (es): news pill, changelog entry, manual section and feature points, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.2 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novedad en la 2.8.2",
  "pill": "Tareas web más seguras, plazos bien contados",
  "title": "Tareas web más seguras, plazos bien contados, una página de conversación más ordenada",
  "notes": "- **Tareas web que se atienen a sus palabras.** StarkLLM compara el día y la hora con sus palabras antes de reservar y no escribe ningún número ni nombre que usted no haya dado. Si falta algo, StarkLLM pregunta una vez y luego dice claramente qué no pudo hacer. Un número de teléfono que no aparecía en ninguna página se quita de la respuesta.\n- **Cookies e inicio de sesión.** Su elección para los avisos de cookies vale para todas las tareas web. Una página que pide una clave de acceso ya no abre la ventana de Windows durante una tarea.\n- **El interruptor de privacidad también detiene lo que está en curso.** Sin conexión y Confidencial detienen ahora al instante las descargas y las respuestas en línea en curso. Dos excepciones: una búsqueda web ya iniciada puede tardar unos segundos más y, con Docker, una descarga ya iniciada del propio motor continúa hasta el final.\n- **Plazos de sus cartas.** Los plazos que corren desde la fecha de la carta, una compra o un contrato se cuentan desde ese día, en los diez idiomas. El último día para presentar objeciones, el último día para devolver algo y la primera fecha posible de fin de un contrato se indican con más fiabilidad.\n- **Nóminas e importes.** El salario neto se lee de la propia nómina, y la diferencia entre dos meses la calcula el programa, no el modelo de IA.\n- **Señales de estafa.** Una carta con señales de estafa ya no se da por auténtica, y un recordatorio de pago falso ya no sustituye a la factura real. Las condiciones normales de los contratos de telefonía en árabe y turco ya no se marcan como sospechosas. Estas advertencias ayudan, pero no pueden detectar todas las estafas.\n- **Una página de conversación más ordenada.** Los interruptores del cuadro de mensaje están en el menú «+».\n- **n8n.** Inicie sesión una vez y siga conectado, también después de reiniciar n8n. Cree un flujo de trabajo a partir de pasos sencillos o de una plantilla, y recupere uno eliminado.\n- **Si el motor no arranca,** la aplicación ofrece enseguida una versión más reciente, si usted permite buscar actualizaciones. El motor arranca ahora también en un PC sin el entorno de ejecución Visual C++ de Microsoft.\n- Muchas correcciones menores. Antes de cada actualización desde la propia aplicación se hace una copia de sus datos.\n\nSigue siendo difícil: las tareas web en sitios que piden un CAPTCHA o bloquean a los visitantes automáticos, por ejemplo algunas búsquedas de vuelos. En ese caso, StarkLLM dice que no terminó. Además, las conexiones con Git, Blender, Word y Excel pueden no iniciarse en algunos PC. Estamos trabajando en una solución.\n\nSus documentos, conversaciones e índice de búsqueda se quedan como están.\n\n**Desde la 2.0.7 o posterior:** Ajustes › Acerca de StarkLLM › «Buscar actualizaciones» › «Descargar e instalar».",
  "manual": {
    "nav": "Novedades de la 2.8.2",
    "h2": "Novedades de la 2.8.2",
    "intro": "Con StarkLLM 2.8.2, las tareas web se atienen a sus palabras, los plazos de sus cartas se cuentan con más fiabilidad y la página de conversación está más ordenada. Todo lo nuevo de la 2.8.1 y de versiones anteriores (abajo) sigue formando parte de la aplicación."
  },
  "features": {
    "inbox": [
      {
        "k": "Plazos de sus cartas",
        "v": "Los plazos que corren desde la fecha de la carta, una compra o un contrato se cuentan desde ese día."
      }
    ],
    "web-tasks": [
      {
        "k": "Tareas web que se atienen a sus palabras",
        "v": "StarkLLM compara el día y la hora con sus palabras antes de reservar y no escribe ningún número ni nombre que usted no haya dado. Si falta algo, StarkLLM pregunta una vez y luego dice claramente qué no pudo hacer."
      }
    ],
    "tools": [
      {
        "k": "Sesión abierta en n8n",
        "v": "Inicie sesión una vez y siga conectado, también después de reiniciar n8n."
      }
    ]
  }
};
