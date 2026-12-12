// StarkLLM 2.8.1 (fr): news pill, changelog entry, manual section, help note and feature points, translated from the
// release notes of the app (PR 505, RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.1 or newer
// (src/i18n/release281.ts), so an early merge is harmless.
export default {
  "tag": "Nouveau dans la 2.8.1",
  "pill": "L’aide intégrée, des conversations longues qui se souviennent",
  "title": "L’aide intégrée, des conversations longues qui retiennent davantage, des réponses plus claires à partir de vos documents",
  "notes": "- **L’aide intégrée.** Une courte visite guidée au premier démarrage et un centre d’aide dans l’application. Lucy répond aux questions sur StarkLLM à partir de l’aide présente sur ce PC. Un formulaire pour les demandes d’assistance et les suggestions ; vos messages sont conservés 90 jours.\n- **Les conversations longues retiennent davantage.** Un résumé tenu à jour garde les premiers faits, un indicateur montre à quel point la conversation est remplie, et Paramètres › Conversation vous laisse choisir la taille. Un message épinglé reste mot pour mot, et un document épinglé est cité dans chaque réponse.\n- **De meilleures réponses à partir de vos documents.** Un petit espace de travail est lu en entier ; dans les plus grands, les meilleurs passages de chaque document sont utilisés, trois fois plus qu’avant sur les PC qui ont assez de mémoire.\n- **Les bons jours de la semaine.** StarkLLM calcule lui-même le jour de la semaine d’une date, au lieu de laisser compter le modèle d’IA.\n- **Des réponses propres.** Le raisonnement interne du modèle n’apparaît plus au milieu d’une réponse.\n- **Plus d’attente silencieuse.** Pendant le chargement d’un modèle, l’application le dit. S’il ne répond pas dans les trois minutes, elle essaie encore une fois, puis affiche un message clair.\n- **Plus de signes d’arnaque.** Les schémas d’arnaque courants dans les e-mails et les SMS, comme une « carte bloquée » pour laquelle il faudrait tenir prêts un code PIN ou un code de confirmation, reçoivent maintenant un avertissement clair. Ces avertissements aident, mais ne peuvent pas repérer toutes les arnaques.\n- **n8n depuis la conversation.** StarkLLM peut lister, expliquer, créer, modifier et tester vos workflows n8n par l’accès MCP de n8n lui-même. Il vous demande avant d’activer ou de supprimer un workflow, et garde une sauvegarde avant chaque modification. Les erreurs s’affichent dans la langue de l’application.\n- **Des tâches web vérifiables.** Une tâche web note ce qu’elle a trouvé et n’annonce « terminé » qu’avec une preuve.\n- **Gribouillis de nuit** est la nouvelle apparence par défaut pour tous ceux qui n’ont jamais choisi de thème.\n- **Des mises à jour plus sûres.** Chaque erreur de mise à jour s’affiche, et le moteur ne démarre que lorsque tous ses fichiers sont complets.\n- De nombreuses petites corrections. Une copie de vos données est faite avant chaque mise à jour.\n\nVos documents, vos conversations et votre index de recherche restent tels quels.\n\n**Depuis la 2.0.7 ou une version ultérieure :** Paramètres › À propos de StarkLLM › « Rechercher des mises à jour » › « Télécharger et installer ».",
  "manual": {
    "nav": "Nouveautés de la 2.8.1",
    "h2": "Nouveautés de la 2.8.1",
    "intro": "StarkLLM 2.8.1 apporte l’aide dans l’application, des conversations longues qui retiennent davantage et des réponses plus claires à partir de vos documents. Toutes les nouveautés de la 2.8.0 et des versions précédentes (plus bas) font toujours partie de l’application."
  },
  "help": "Depuis la 2.8.1, l’application a sa propre aide : une courte visite guidée au premier démarrage, un centre d’aide (F1), Lucy, qui répond aux questions sur StarkLLM à partir de l’aide présente sur votre PC, et un formulaire pour les demandes d’assistance et les suggestions.",
  "features": {
    "documents": [
      {
        "k": "Conversations longues",
        "v": "Un résumé tenu à jour garde les premiers faits, et un indicateur montre à quel point la conversation est remplie ; la taille se choisit dans Paramètres › Conversation. Un message épinglé reste mot pour mot."
      },
      {
        "k": "De meilleures réponses à partir des documents",
        "v": "Un petit espace de travail est lu en entier ; dans les plus grands, les meilleurs passages de chaque document sont utilisés."
      }
    ],
    "tools": [
      {
        "k": "n8n depuis la conversation",
        "v": "Avec votre propre n8n, StarkLLM peut lister, expliquer, créer, modifier et tester vos workflows par l’accès MCP de n8n. Il demande avant d’activer ou de supprimer un workflow et garde une sauvegarde avant chaque modification. n8n est un programme à part ; StarkLLM ne l’inclut pas."
      }
    ],
    "themes": [
      {
        "k": "Gribouillis de nuit par défaut",
        "v": "Qui n’a jamais choisi de thème voit StarkLLM en Gribouillis de nuit."
      }
    ]
  }
};
