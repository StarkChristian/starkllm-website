// StarkLLM 2.8.4 (fr): news pill, changelog entry, manual section and feature point, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.4 or newer (src/i18n/release281.ts).
export default {
  "tag": "Nouveau dans 2.8.4",
  "pill": "Des réponses plus rapides sur les petits PC, des sauvegardes plus fiables",
  "title": "Des réponses plus rapides sur les petits PC, une date de résiliation que vous pouvez vérifier, des sauvegardes plus fiables",
  "notes": "- **Petits PC.** Le modèle d'IA que StarkLLM installe sur un PC avec peu de mémoire répond maintenant tout de suite dans le chat, sans réfléchir d'abord. Si vous utilisez déjà `qwen3:4b`, vous le gardez, et il n'écrit plus ses réflexions devant la réponse. Dans notre test sur un PC sans carte graphique, deux phrases ont pris 7 secondes au lieu de plus de 7 minutes.\n- **Résilier un contrat à temps.** Quand un contrat indique une fin claire et un délai de préavis clair, StarkLLM compte à rebours depuis cette fin et affiche la fin, le délai et le dernier jour pour donner le préavis, afin que vous puissiez les vérifier. Si le contrat laisse place au doute, StarkLLM n'indique aucun jour et renvoie à la clause du contrat. La liste des échéances n'affiche plus la fin d'un contrat comme dernier jour pour donner le préavis. Les réponses dépendent du modèle d'IA et peuvent encore être fausses : veuillez vérifier un délai important dans le contrat.\n- **Sauvegarde.** Une sauvegarde faite pendant la lecture de documents est complète : StarkLLM copie l'index de recherche pendant que rien n'y est écrit, et vérifie chaque copie. Si cela ne réussit pas, il le dit. StarkLLM essaie de réparer un index de recherche endommagé au prochain démarrage. En cas d'échec, vous pouvez quand même faire une sauvegarde chiffrée : vos documents, conversations et paramètres y sont, les souvenirs enregistrés n'y sont pas, et StarkLLM vous le signale.\n- **Restaurer une sauvegarde chiffrée.** Sous Windows, la restauration d'une sauvegarde chiffrée restait inachevée, même après un redémarrage. Elle se termine maintenant au démarrage suivant. Si une restauration est encore en attente sur votre PC, cette version la termine à l'ouverture : les données de la sauvegarde prennent alors la place des données actuelles, qui sont conservées en copie jusqu'à ce que vous la supprimiez.\n- **Premier démarrage sans Ollama.** « Ouvrir StarkLLM quand même » affichait une page de connexion. Ce bouton ouvre maintenant l'application.\n- **Les sauvegardes que vous avez déjà.** Gardez les anciennes sauvegardes .zip aussi confidentielles que vos documents, ou faites une nouvelle sauvegarde avec cette version et supprimez les anciennes.\n- Restaurer une sauvegarde sur un nouveau PC : fermez ensuite complètement StarkLLM et rouvrez-le. D’ici là, il peut afficher la page de connexion.\n\nVos documents et vos conversations restent comme ils sont.",
  "manual": {
    "nav": "Nouveau dans 2.8.4",
    "h2": "Nouveau dans 2.8.4",
    "intro": "Avec StarkLLM 2.8.4, les PC avec peu de mémoire répondent tout de suite, le dernier jour pour résilier un contrat est compté à rebours depuis sa fin et affiché pour que vous puissiez le vérifier, et les sauvegardes sont mieux vérifiées. Toutes les nouveautés de 2.8.3 (ci-dessous) en font toujours partie."
  },
  "features": {
    "inbox": [
      {
        "k": "Dernier jour pour résilier",
        "v": "Quand un contrat indique une fin claire et un délai de préavis clair, StarkLLM compte à rebours depuis cette fin et affiche la fin, le délai et le dernier jour, afin que vous puissiez les vérifier. Si le contrat laisse place au doute, il n'indique aucun jour et renvoie à la clause. Veuillez vérifier un délai important dans le contrat."
      }
    ]
  }
};
