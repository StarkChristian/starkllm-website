// StarkLLM 2.8.3 (fr): news pill, changelog entry, manual section and feature point, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.3 or newer (src/i18n/release281.ts).
export default {
  "tag": "Nouveau dans 2.8.3",
  "pill": "Des connexions qui démarrent, des outils que le chat utilise vraiment",
  "title": "Des connexions qui démarrent, des outils que le chat utilise vraiment",
  "notes": "- **Les connexions à Git, Excel, Word, Blender et d'autres démarrent sous Windows.** Windows 11 avec Smart App Control bloquait leurs fichiers programme. StarkLLM apporte maintenant un Python signé par son éditeur. Si une telle connexion ne démarrait pas, supprimez-la dans Paramètres › Connexions et ajoutez-la de nouveau. Excel et Word demandent maintenant le dossier qu'ils peuvent utiliser : veuillez rajouter ces deux connexions dans tous les cas.\n- **Vos outils connectés fonctionnent dans le chat.** Un appel à la connexion « Fichiers » était coupé quand le dossier a un long chemin (« Malformed Tool Call JSON »), ou la réponse disait que vos documents n'en parlent pas. Les deux sont corrigés : le chat utilise l'outil et, comme avant, vous demande avant chaque appel.\n- **Des messages plus clairs.** Quand Windows bloque un fichier programme d'une connexion, StarkLLM le dit.\n- **La langue de votre question.** Dans de rares cas, une question plus longue posée dans une autre langue recevait une réponse dans l'ancienne langue du chat. C'est corrigé.\n\nChaque connexion vous demande toujours avant de lire ou de modifier quelque chose. Les réponses dépendent du modèle d'IA : un petit modèle peut encore oublier un outil.\n\nVos documents, vos chats et l'index de recherche restent comme ils sont.",
  "manual": {
    "nav": "Nouveau dans 2.8.3",
    "h2": "Nouveau dans 2.8.3",
    "intro": "StarkLLM 2.8.3 répare sous Windows les connexions à des programmes comme Git, Excel, Word et Blender, et le chat utilise désormais vos outils connectés. Toutes les nouveautés de 2.8.2 (ci-dessous) en font toujours partie."
  },
  "features": {
    "tools": [
      {
        "k": "Outils connectés dans le chat",
        "v": "Posez une question sur un fichier d'un dossier que vous avez autorisé, et le chat utilise la connexion. Il vous demande avant chaque appel."
      }
    ]
  }
};
