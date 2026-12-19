// StarkLLM 2.8.3 (es): news pill, changelog entry, manual section and feature point, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.3 or newer (src/i18n/release281.ts).
export default {
  "tag": "Novedades de 2.8.3",
  "pill": "Conexiones que arrancan y herramientas que el chat usa de verdad",
  "title": "Conexiones que arrancan y herramientas que el chat usa de verdad",
  "notes": "- **Las conexiones con Git, Excel, Word, Blender y otros arrancan en Windows.** Windows 11 con Smart App Control bloqueaba sus archivos de programa. StarkLLM incluye ahora un Python firmado por su editor. Si una de estas conexiones no arrancaba, elimínela en Ajustes › Conexiones y añádala de nuevo. Excel y Word ahora preguntan qué carpeta pueden usar: vuelva a añadir estas dos en todo caso.\n- **Sus herramientas conectadas funcionan en el chat.** Una llamada a la conexión «Archivos» se cortaba cuando la carpeta tenía una ruta larga («Malformed Tool Call JSON»), o la respuesta decía que sus documentos no contienen nada al respecto. Ambas cosas están corregidas: el chat usa la herramienta y, como antes, le pregunta antes de cada llamada.\n- **Mensajes más claros.** Cuando Windows bloquea un archivo de programa de una conexión, StarkLLM lo dice.\n- **El idioma de su pregunta.** En casos raros, una pregunta más larga en otro idioma se respondía en el idioma anterior del chat. Está corregido.\n\nCada conexión sigue preguntándole antes de leer o cambiar algo. Las respuestas dependen del modelo de IA: un modelo pequeño todavía puede pasar por alto una herramienta.\n\nSus documentos, chats y el índice de búsqueda se quedan como están.",
  "manual": {
    "nav": "Novedades de 2.8.3",
    "h2": "Novedades de 2.8.3",
    "intro": "StarkLLM 2.8.3 repara en Windows las conexiones con programas como Git, Excel, Word y Blender, y el chat usa ahora sus herramientas conectadas. Todo lo nuevo de 2.8.2 (abajo) sigue incluido."
  },
  "features": {
    "tools": [
      {
        "k": "Herramientas conectadas en el chat",
        "v": "Pregunte por un archivo de una carpeta que haya permitido y el chat usará la conexión. Le pregunta antes de cada llamada."
      }
    ]
  }
};
