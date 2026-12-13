// StarkLLM 2.8.1 (es): news pill, changelog entry, manual section, help note and feature points, translated from the
// release notes of the app (PR 505, RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.1 or newer
// (src/i18n/release281.ts), so an early merge is harmless.
export default {
  "tag": "Novedad en la 2.8.1",
  "pill": "Ayuda integrada y conversaciones largas que recuerdan",
  "title": "Ayuda integrada, conversaciones largas con mejor memoria, respuestas más claras de sus documentos",
  "notes": "- **Ayuda integrada.** Una breve visita guiada en el primer inicio y un centro de ayuda dentro de la aplicación. Lucy responde preguntas sobre StarkLLM a partir de la ayuda que hay en este PC. Además, un formulario para solicitudes de soporte y sugerencias; sus mensajes se guardan 90 días.\n- **Las conversaciones largas recuerdan más.** Un resumen que se va actualizando conserva los datos del principio. Un indicador muestra lo llena que está la conversación, y en Ajustes › Conversación usted elige el tamaño. Un mensaje fijado se conserva palabra por palabra, y un documento fijado se nombra en cada respuesta.\n- **Mejores respuestas de sus documentos.** Un espacio de trabajo pequeño se lee entero. En los más grandes se usan los mejores pasajes de cada documento, el triple que antes en los PC con memoria suficiente. La búsqueda encuentra ahora con más fiabilidad las cartas y nóminas escaneadas.\n- **Fechas y días de la semana correctos.** StarkLLM calcula él mismo el día de la semana de una fecha, en lugar de dejar que el modelo de IA cuente. Si una respuesta da una fecha límite o un día de la semana equivocados, StarkLLM añade una línea con el dato correcto.\n- **Respuestas limpias.** El razonamiento interno del modelo ya no aparece en medio de una respuesta.\n- **Sin esperas en silencio.** Mientras se carga un modelo, la aplicación lo dice. Si no responde en tres minutos, lo intenta una vez más y luego muestra un mensaje claro.\n- **Más señales de estafa.** Los patrones de estafa habituales en correos y SMS, como una «tarjeta bloqueada» para la que debe tener a mano el PIN o un código de confirmación, reciben ahora una advertencia clara. Lo mismo ocurre con los SMS pegados con un enlace escrito sin «http». Si ante una carta o un SMS sospechosos pregunta «¿Debo pagar esto?», la advertencia va antes de la respuesta, y en ella no se repiten el número de cuenta ni el nombre del beneficiario del estafador. Estas advertencias ayudan, pero no pueden detectar todas las estafas.\n- **n8n desde la conversación.** StarkLLM puede listar, explicar, crear, cambiar y probar sus flujos de trabajo de n8n a través del acceso MCP del propio n8n. Le pregunta antes de activar o eliminar un flujo de trabajo y guarda una copia de seguridad antes de cada cambio. Los errores se muestran en el idioma de la aplicación. n8n es un programa aparte; StarkLLM no lo incluye.\n- **Tareas web que puede comprobar.** Una tarea web toma nota de lo que encuentra y solo dice «hecho» con pruebas.\n- **Noche de garabatos** es el nuevo aspecto predeterminado para quien nunca eligió un tema.\n- **Vincular el móvil sin escanear.** En Ajustes › Teléfono hay ahora un botón «Copiar enlace» junto al código QR de vinculación.\n- **Actualizaciones más seguras.** Se muestra cada error de actualización, y el motor solo arranca cuando todos sus archivos están completos. Antes de cada actualización se hace una copia de sus datos.\n- Muchas correcciones menores.\n\nSus documentos, conversaciones e índice de búsqueda se quedan como están.\n\n**Desde la 2.0.7 o posterior:** Ajustes › Acerca de StarkLLM › «Buscar actualizaciones» › «Descargar e instalar».",
  "manual": {
    "nav": "Novedades de la 2.8.1",
    "h2": "Novedades de la 2.8.1",
    "intro": "StarkLLM 2.8.1 trae la ayuda a la aplicación, conversaciones largas que recuerdan más, respuestas más claras de sus documentos y una mejor comprobación de los mensajes de estafa. Todo lo nuevo de la 2.8.0 y de versiones anteriores (más abajo) sigue formando parte de la aplicación."
  },
  "help": "Desde la 2.8.1 la aplicación trae su propia ayuda: una breve visita guiada en el primer inicio, un centro de ayuda (F1), Lucy, que responde preguntas sobre StarkLLM a partir de la ayuda que hay en su PC, y un formulario para solicitudes de soporte y sugerencias.",
  "features": {
    "documents": [
      {
        "k": "Conversaciones largas",
        "v": "Un resumen que se va actualizando conserva los datos del principio, y un indicador muestra lo llena que está la conversación. El tamaño se elige en Ajustes › Conversación. Un mensaje fijado se conserva palabra por palabra."
      },
      {
        "k": "Mejores respuestas de los documentos",
        "v": "Un espacio de trabajo pequeño se lee entero. En los más grandes se usan los mejores pasajes de cada documento."
      },
      {
        "k": "Fechas correctas",
        "v": "Si una respuesta da una fecha límite o un día de la semana equivocados, StarkLLM añade una línea con el dato correcto."
      }
    ],
    "scans": [
      {
        "k": "Cartas escaneadas",
        "v": "La búsqueda encuentra ahora con más fiabilidad las cartas y nóminas escaneadas."
      }
    ],
    "safety": [
      {
        "k": "Cartas y SMS sospechosos",
        "v": "Si pregunta «¿Debo pagar esto?», la advertencia de estafa va antes de la respuesta, y no se repiten el número de cuenta ni el nombre del beneficiario. Las advertencias ayudan, pero no pueden detectar todas las estafas."
      }
    ],
    "tools": [
      {
        "k": "n8n desde la conversación",
        "v": "Con su propio n8n, StarkLLM puede listar, explicar, crear, cambiar y probar sus flujos de trabajo a través del acceso MCP de n8n. Pregunta antes de activar o eliminar un flujo de trabajo y guarda una copia de seguridad antes de cada cambio. n8n es un programa aparte; StarkLLM no lo incluye."
      }
    ],
    "themes": [
      {
        "k": "Noche de garabatos por defecto",
        "v": "Quien nunca eligió un tema ve StarkLLM en Noche de garabatos."
      }
    ]
  }
};
