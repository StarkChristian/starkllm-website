// StarkLLM 2.8.4 (es): news pill, changelog entry, manual section and feature point, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.4 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novedades de 2.8.4",
  "pill": "Respuestas más rápidas en PC pequeños, copias de seguridad más fiables",
  "title": "Respuestas más rápidas en PC pequeños, una fecha de baja que puede comprobar, copias de seguridad más fiables",
  "notes": "- **PC pequeños.** El modelo de IA que StarkLLM configura en un PC con poca memoria responde ahora de inmediato en el chat, sin pensar antes. Si ya usa `qwen3:4b`, lo conserva, y el modelo ya no escribe sus reflexiones delante de la respuesta. En nuestra prueba en un PC sin tarjeta gráfica, dos frases tardaron 7 segundos en lugar de más de 7 minutos.\n- **Dar de baja un contrato a tiempo.** Cuando un contrato indica un fin claro y un plazo de preaviso claro, StarkLLM cuenta hacia atrás desde ese fin y muestra el fin, el plazo y el último día para avisar, para que usted pueda comprobarlos. Si el contrato deja lugar a dudas, StarkLLM no indica ningún día y remite a la cláusula del contrato. La lista de plazos ya no muestra el fin de un contrato como último día para avisar. Las respuestas dependen del modelo de IA y todavía pueden ser erróneas: compruebe un plazo importante en el contrato.\n- **Copia de seguridad.** Una copia de seguridad hecha mientras se leen documentos está completa: StarkLLM copia el índice de búsqueda mientras no se escribe nada en él y comprueba cada copia. Si no lo consigue, lo indica. StarkLLM intenta reparar un índice de búsqueda dañado en el siguiente inicio. Si no es posible, todavía puede hacer una copia de seguridad cifrada: contiene sus documentos, conversaciones y ajustes, pero no los recuerdos guardados, y StarkLLM se lo indica.\n- **Restaurar una copia de seguridad cifrada.** En Windows, la restauración de una copia cifrada quedaba sin terminar, incluso después de reiniciar. Ahora se completa en el siguiente inicio. Si en su PC todavía hay una restauración pendiente, esta versión la completa al abrirla: los datos de la copia ocupan entonces el lugar de los datos actuales, que se conservan como copia hasta que usted la elimine.\n- **Primer inicio sin Ollama.** «Abrir StarkLLM de todos modos» mostraba una página de inicio de sesión. Ahora abre la aplicación.\n- **Copias de seguridad que ya tiene.** Guarde las copias .zip antiguas con la misma confidencialidad que sus documentos, o haga una copia nueva con esta versión y elimine las antiguas.\n- Restaurar una copia de seguridad en un PC nuevo: después cierre StarkLLM por completo y ábralo de nuevo. Hasta entonces puede mostrar la página de inicio de sesión.\n\nSus documentos y conversaciones se quedan como están.",
  "manual": {
    "nav": "Novedades de 2.8.4",
    "h2": "Novedades de 2.8.4",
    "intro": "Con StarkLLM 2.8.4, los PC con poca memoria responden de inmediato, el último día para dar de baja un contrato se cuenta hacia atrás desde su fin y se muestra para que usted pueda comprobarlo, y las copias de seguridad se comprueban mejor. Todo lo nuevo de 2.8.3 (abajo) sigue incluido."
  },
  "features": {
    "inbox": [
      {
        "k": "Último día para dar de baja",
        "v": "Cuando un contrato indica un fin claro y un plazo de preaviso claro, StarkLLM cuenta hacia atrás desde ese fin y muestra el fin, el plazo y el último día, para que usted pueda comprobarlos. Si el contrato deja lugar a dudas, no indica ningún día y remite a la cláusula. Compruebe un plazo importante en el contrato."
      }
    ]
  }
};
