// StarkLLM 2.9.1 (es): changelog entry, translated from the release notes of the app (RELEASE_NOTES.md). Small fixes only, so
// no news pill, manual section or feature point. Nothing shows before the GitHub release is 2.9.1 (src/i18n/release281.ts).
export default {
  "title": "Pagar e iniciar sesión son siempre pasos suyos en las tareas web",
  "notes": "- **Pagos, compras, transferencias de dinero e inicio de sesión.** En una tarea web, StarkLLM no hace estos pasos por usted, ni siquiera después de un sí. Cuando está seguro, la tarea se detiene antes del paso y su respuesta le dice qué paso le queda por hacer a usted. Cuando no está seguro, pregunta primero: la pregunta dice que el clic podría pagar, comprar o iniciar sesión, y con «No permitir» el paso queda en sus manos. Antes de reservar, enviar o borrar, StarkLLM le sigue preguntando, como hasta ahora.\n- **Tareas web programadas.** Cuando una tarea programada se detiene antes de uno de estos pasos, la lista de tareas programadas lo indica.\n- **Respuestas marcadas.** Se ha corregido cómo se marcan las respuestas de sus documentos y de la búsqueda web.\n\nSus documentos y conversaciones siguen como están."
};
