// StarkLLM 2.8.1 (fr): news pill, changelog entry, manual section, help note and feature points, translated from the
// release notes of the app (PR 505, RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.1 or newer
// (src/i18n/release281.ts), so an early merge is harmless.
export default {
  "tag": "Nouveau dans la 2.8.1",
  "pill": "L’aide intégrée, des conversations longues qui se souviennent",
  "title": "L’aide intégrée, des conversations longues à meilleure mémoire, des réponses plus claires à partir de vos documents",
  "notes": "- **L’aide intégrée.** Une courte visite guidée au premier démarrage et un centre d’aide dans l’application. Lucy répond aux questions sur StarkLLM à partir de l’aide présente sur ce PC. Un formulaire permet aussi d’envoyer des demandes d’assistance et des suggestions ; vos messages sont conservés 90 jours.\n- **Les conversations longues retiennent davantage.** Un résumé tenu à jour garde les premiers faits. Un indicateur montre à quel point la conversation est remplie, et Paramètres › Conversation vous laisse choisir la taille. Un message épinglé reste mot pour mot, et un document épinglé est cité dans chaque réponse.\n- **De meilleures réponses à partir de vos documents.** Un petit espace de travail est lu en entier. Dans les plus grands, les meilleurs passages de chaque document sont utilisés, trois fois plus qu’avant sur les PC qui ont assez de mémoire. La recherche retrouve aussi plus sûrement les courriers et fiches de paie numérisés.\n- **Des dates et des jours de la semaine exacts.** StarkLLM calcule lui-même le jour de la semaine d’une date, au lieu de laisser compter le modèle d’IA. Si une réponse donne une date limite ou un jour de la semaine erroné, StarkLLM ajoute une ligne avec la bonne information.\n- **Des réponses propres.** Le raisonnement interne du modèle n’apparaît plus au milieu d’une réponse.\n- **Plus d’attente silencieuse.** Pendant le chargement d’un modèle, l’application le dit. S’il ne répond pas dans les trois minutes, elle essaie encore une fois, puis affiche un message clair.\n- **Plus de signes d’arnaque.** Les schémas d’arnaque courants dans les e-mails et les SMS, comme une « carte bloquée » pour laquelle il faudrait tenir prêts un code PIN ou un code de confirmation, reçoivent maintenant un avertissement clair. C’est aussi le cas des SMS collés dont le lien est écrit sans « http ». Si, devant un courrier ou un SMS suspect, vous demandez « Dois-je payer ceci ? », l’avertissement passe avant la réponse, et le numéro de compte et le nom du bénéficiaire de l’escroc n’y sont pas repris. Ces avertissements aident, mais ne peuvent pas repérer toutes les arnaques.\n- **n8n depuis la conversation.** StarkLLM peut lister, expliquer, créer, modifier et tester vos workflows n8n par l’accès MCP de n8n lui-même. Il vous demande avant d’activer ou de supprimer un workflow, et garde une sauvegarde avant chaque modification. Les erreurs s’affichent dans la langue de l’application. n8n est un programme à part ; StarkLLM ne l’inclut pas.\n- **Des tâches web vérifiables.** Une tâche web note ce qu’elle a trouvé et n’annonce « terminé » qu’avec une preuve.\n- **Gribouillis de nuit** est la nouvelle apparence par défaut pour tous ceux qui n’ont jamais choisi de thème.\n- **Associer le téléphone sans scanner.** Dans Paramètres › Téléphone, un bouton « Copier le lien » se trouve maintenant à côté du code QR d’association.\n- **Des mises à jour plus sûres.** Chaque erreur de mise à jour s’affiche, et le moteur ne démarre que lorsque tous ses fichiers sont complets. Une copie de vos données est faite avant chaque mise à jour.\n- De nombreuses petites corrections.\n\nVos documents, vos conversations et votre index de recherche restent tels quels.\n\n**Depuis la 2.0.7 ou une version ultérieure :** Paramètres › À propos de StarkLLM › « Rechercher des mises à jour » › « Télécharger et installer ».",
  "manual": {
    "nav": "Nouveautés de la 2.8.1",
    "h2": "Nouveautés de la 2.8.1",
    "intro": "StarkLLM 2.8.1 apporte l’aide dans l’application, des conversations longues qui retiennent davantage, des réponses plus claires à partir de vos documents et un meilleur contrôle des messages d’arnaque. Toutes les nouveautés de la 2.8.0 et des versions précédentes (plus bas) font toujours partie de l’application."
  },
  "help": "Depuis la 2.8.1, l’application a sa propre aide : une courte visite guidée au premier démarrage, un centre d’aide (F1), Lucy, qui répond aux questions sur StarkLLM à partir de l’aide présente sur votre PC, et un formulaire pour les demandes d’assistance et les suggestions.",
  "features": {
    "documents": [
      {
        "k": "Conversations longues",
        "v": "Un résumé tenu à jour garde les premiers faits, et un indicateur montre à quel point la conversation est remplie. La taille se choisit dans Paramètres › Conversation. Un message épinglé reste mot pour mot."
      },
      {
        "k": "De meilleures réponses à partir des documents",
        "v": "Un petit espace de travail est lu en entier. Dans les plus grands, les meilleurs passages de chaque document sont utilisés."
      },
      {
        "k": "Des dates exactes",
        "v": "Si une réponse donne une date limite ou un jour de la semaine erroné, StarkLLM ajoute une ligne avec la bonne information."
      }
    ],
    "scans": [
      {
        "k": "Courriers numérisés",
        "v": "La recherche retrouve plus sûrement les courriers et fiches de paie numérisés."
      }
    ],
    "safety": [
      {
        "k": "Courriers et SMS suspects",
        "v": "Si vous demandez « Dois-je payer ceci ? », l’avertissement contre l’arnaque passe avant la réponse, sans reprendre le numéro de compte ni le nom du bénéficiaire. Les avertissements aident, mais ne peuvent pas repérer toutes les arnaques."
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
