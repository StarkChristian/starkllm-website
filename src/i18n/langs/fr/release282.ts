// StarkLLM 2.8.2 (fr): news pill, changelog entry, manual section and feature points, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.2 or newer (src/i18n/release281.ts).
export default {
  "tag": "Nouveau dans la 2.8.2",
  "pill": "Des tâches web plus sûres, des délais bien comptés",
  "title": "Des tâches web plus sûres, des délais bien comptés, une page de conversation mieux rangée",
  "notes": "- **Des tâches web qui s’en tiennent à vos mots.** StarkLLM compare le jour et l’heure à votre demande avant de réserver et ne saisit aucun numéro ni aucun nom que vous n’avez pas donné. S’il manque quelque chose, StarkLLM pose la question une fois, puis dit clairement ce qu’il n’a pas pu faire. Un numéro de téléphone qui ne figurait sur aucune page est retiré de la réponse.\n- **Cookies et connexion.** Votre choix pour les bandeaux de cookies vaut pour chaque tâche web. Une page qui demande une clé d’accès n’ouvre plus la fenêtre de Windows pendant une tâche.\n- **L’interrupteur de confidentialité arrête aussi ce qui est en cours.** Hors ligne et Confidentiel arrêtent désormais aussitôt les téléchargements et les réponses en ligne en cours. Deux exceptions : une recherche web déjà lancée peut durer encore quelques secondes et, avec Docker, un téléchargement déjà commencé du moteur lui-même va jusqu’au bout.\n- **Les délais de vos courriers.** Les délais qui courent à partir de la date du courrier, d’un achat ou d’un contrat sont comptés à partir de ce jour, dans les dix langues. Le dernier jour pour contester, le dernier jour pour renvoyer un article et la première date de fin possible d’un contrat sont indiqués de façon plus fiable.\n- **Fiches de paie et montants.** Le salaire net est lu sur la fiche de paie elle-même, et l’écart entre deux mois est calculé par le programme, pas par le modèle d’IA.\n- **Signes d’arnaque.** Un courrier qui présente des signes d’arnaque n’est plus présenté comme authentique, et une fausse relance ne remplace plus la vraie facture. Les conditions ordinaires des contrats de téléphonie en arabe et en turc ne sont plus signalées. Ces avertissements aident, mais ne peuvent pas repérer toutes les arnaques.\n- **Une page de conversation mieux rangée.** Les options de la zone de message se trouvent dans le menu « + ».\n- **n8n.** Connectez-vous une fois et restez connecté, même après un redémarrage de n8n. Créez un workflow à partir d’étapes simples ou d’un modèle, et restaurez un workflow supprimé.\n- **Si le moteur ne démarre pas,** l’application propose aussitôt une version plus récente, si vous autorisez la recherche de mises à jour. Le moteur démarre désormais aussi sur un PC sans l’environnement d’exécution Visual C++ de Microsoft.\n- De nombreuses petites corrections. Une copie de vos données est faite avant chaque mise à jour lancée depuis l’application.\n\nToujours difficile : les tâches web sur les sites qui demandent un CAPTCHA ou bloquent les visiteurs automatiques, par exemple certaines recherches de vols. StarkLLM dit alors qu’il n’a pas terminé. De plus, les connexions à Git, Blender, Word et Excel peuvent ne pas démarrer sur certains PC. Nous travaillons à une solution.\n\nVos documents, vos conversations et votre index de recherche restent tels quels.\n\n**Depuis la 2.0.7 ou une version ultérieure :** Paramètres › À propos de StarkLLM › « Rechercher des mises à jour » › « Télécharger et installer ».",
  "manual": {
    "nav": "Nouveautés de la 2.8.2",
    "h2": "Nouveautés de la 2.8.2",
    "intro": "Avec StarkLLM 2.8.2, les tâches web s’en tiennent à vos mots, les délais de vos courriers sont comptés de façon plus fiable et la page de conversation est mieux rangée. Toutes les nouveautés de la 2.8.1 et des versions précédentes (ci-dessous) font toujours partie de l’application."
  },
  "features": {
    "inbox": [
      {
        "k": "Les délais de vos courriers",
        "v": "Les délais qui courent à partir de la date du courrier, d’un achat ou d’un contrat sont comptés à partir de ce jour."
      }
    ],
    "web-tasks": [
      {
        "k": "Des tâches web qui s’en tiennent à vos mots",
        "v": "StarkLLM compare le jour et l’heure à votre demande avant de réserver et ne saisit aucun numéro ni aucun nom que vous n’avez pas donné. S’il manque quelque chose, StarkLLM pose la question une fois, puis dit clairement ce qu’il n’a pas pu faire."
      }
    ],
    "tools": [
      {
        "k": "Rester connecté à n8n",
        "v": "Connectez-vous une fois et restez connecté, même après un redémarrage de n8n."
      }
    ]
  }
};
