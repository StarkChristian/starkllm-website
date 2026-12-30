// StarkLLM 2.9.0 (fr): news pill, changelog entry and manual section, written from the release notes of the app
// (RELEASE_NOTES.md) in a shorter form, and the words of the first Mac version (`mac`, src/i18n/release290.ts).
// Nothing of it shows before the GitHub release is 2.9.0 or newer (src/i18n/release281.ts); the Mac download and the
// Mac requirements show only when that release has the Mac disk image.
export default {
  "tag": "Nouveau dans 2.9.0",
  "pill": "StarkLLM pour Mac, le portugais, les tableaux des PDF",
  "title": "StarkLLM pour Mac, le portugais, les tableaux des PDF, des dates calculées",
  "notes": "- **StarkLLM pour Mac.** La première version pour les Mac à puce Apple. Voir « StarkLLM pour Mac » plus bas.\n- **Portugais.** L’application, son aide et le programme d’installation parlent maintenant portugais. C’est la onzième langue.\n- **Tableaux dans les PDF.** Un tableau à bordures dans un PDF peut être affiché comme tableau et enregistré en fichier CSV ou Excel. Une réponse indique la cellule d’où elle vient, par exemple « tableau 1, B2 ». Un PDF ajouté avant cette version doit d’abord être relu.\n- **Les dates sont calculées, pas devinées.** Les jours entre deux dates, les jours restants jusqu’à une date, les jours ouvrés et les dates du calendrier persan sont calculés par le programme, et non par le modèle d’IA.\n- **Ordinateurs lents.** Une réponse qui prend trop de temps n’est plus perdue : ce qui a été écrit reste, et StarkLLM vous dit ce que vous pouvez faire.\n- **Petits PC.** Les réponses sur vos documents arrivent plus vite sur un PC avec peu de mémoire et sans carte graphique.\n- **Les longues conversations en persan, en arabe et dans d’autres écritures** gardent les informations de leur début.\n- **Une lettre, une réponse.** Une question sur « cette lettre » reçoit une réponse tirée de cette lettre seule, pas des autres lettres de l’espace de travail.\n- **Des boutons qui s’expliquent.** Pointez un bouton de la zone de message, ou appuyez longuement dessus, et il dit ce qu’il fait.\n- **E-mails enregistrés.** Un fichier .eml peut être ajouté comme document. Ses pièces jointes sont lues aussi.\n- **Ce que StarkLLM sait de vous.** Vous pouvez le voir, le modifier et le supprimer, et activer ou désactiver la mémoire pour chaque espace de travail. StarkLLM demande avant de retenir quelque chose d’une conversation.\n- **Taille du texte et polices.** Un texte de 85 à 200 pour cent, et un choix de polices. L’une d’elles est plus facile à lire en cas de dyslexie.\n- **Les réglages en dix pages claires,** avec une corbeille pour les éléments supprimés.\n- **Voix.** La dictée dans vos langues, et la lecture à voix haute avec une voix pour chaque langue.\n- **Cette lettre est-elle fausse ?** La question de savoir si une lettre est du phishing ou un faux reçoit la vérification d’arnaque dans toutes les langues.\n- **Sauvegarde.** Un espace de travail que vous ouvrez pendant une sauvegarde ne gâche plus la sauvegarde.\n- **Longues discussions.** Une réponse qui tournait en rond et a été arrêtée n’est plus recopiée dans les réponses suivantes.\n- **Modèles sans censure.** Le hub de modèles a sa propre section fermée pour les modèles dont d’autres personnes ont retiré les refus. Chaque carte indique l’auteur, la licence et notre propre test. Ils ne sont jamais choisis tout seuls : vous ouvrez la section et vous décidez. Ils ne sont pas faits par StarkLLM, et vous êtes responsable de ce que vous faites de leurs réponses. Ils sont proposés pour les PC avec une carte graphique de 8 Go ou plus.\n- **Modèles cloud.** Un modèle qui fonctionne sur les serveurs d’Ollama porte la mention « Cloud », et ses réponses disent quel modèle les a écrites.\n- **Vos propres modèles.** Un modèle que vous avez créé vous-même avec Ollama ne devient jamais tout seul le modèle de discussion. Vous pouvez toujours le choisir dans le hub de modèles.\n- **Un badge en haut** indique si StarkLLM est « Connecté », « Hors ligne » ou « Confidentiel ».\n- **Bientôt : installer avec winget et Homebrew.** Après la publication, StarkLLM pourra aussi s’installer depuis le terminal : avec winget sous Windows et avec Homebrew sur le Mac.\n- D’autres améliorations de sécurité et de nombreuses petites corrections.\n\n### StarkLLM pour Mac (première version)\n\n- **Il vous faut :** un Mac à puce Apple (M1 ou plus récent), macOS 15 ou plus récent, 8 Go de mémoire (16 Go ou plus, c’est mieux), 15 Go d’espace libre et [Ollama](https://ollama.com), qui fait fonctionner les modèles d’IA. Les Mac Intel ne sont pas pris en charge.\n- **Installation :** ouvrez le fichier .dmg et faites glisser StarkLLM dans Applications. L’application est signée et vérifiée par Apple.\n- **Les Mac avec moins de 20 Go de mémoire** reçoivent le plus petit modèle d’IA lors d’une nouvelle installation.\n- **Pas encore sur Mac :** les tâches web dans la fenêtre de navigateur de StarkLLM, le terminal, les connexions qui lancent un programme, l’enregistrement du son du Mac pendant une réunion et l’installation automatique des mises à jour. StarkLLM vous signale une nouvelle version et ouvre la page de téléchargement.\n\n### L’application Android\n\n- **Portugais.** L’application Android parle aussi portugais.\n- **Tablettes.** Dans une fenêtre large, la liste des discussions et la discussion ouverte sont côte à côte. En persan et en arabe, la liste est à droite.\n- **Langue.** Changer de langue change toute l’application d’un coup. La langue peut être choisie avant d’associer le téléphone au PC.\n- **Ce que vous avez tapé reste** quand vous tournez la tablette, et quand Android a fermé l’application en arrière-plan.\n- **Une nouvelle page de discussion et d’accueil.** L’application dit honnêtement si le PC est joignable, et elle s’ouvre aussi sans lui.\n\nLes réponses dépendent du modèle d’IA et peuvent encore être fausses : vérifiez une date ou un montant important dans la lettre.\n\nVos documents, vos conversations et l’index de recherche restent comme ils sont.",
  "manual": {
    "nav": "Nouveau dans 2.9.0",
    "h2": "Nouveau dans 2.9.0",
    "intro": "Avec StarkLLM 2.9.0, il existe une première version pour les Mac à puce Apple, l’application parle portugais, les tableaux des PDF peuvent être affichés et enregistrés, et les dates sont calculées par le programme au lieu du modèle d’IA. Toutes les nouveautés de 2.8.4 (ci-dessous) en font toujours partie."
  },
  "mac": {
    "was": "Mac : bientôt disponible. La version Mac est en dernière phase de test et sortira bientôt, signée avec notre certificat de développeur Apple.",
    "now": "Mac : puce Apple (M1 ou plus récent) avec macOS 15 ou plus récent. Les Mac Intel ne sont pas pris en charge.",
    "lede": "Gratuit pour Windows 10 et 11 et pour les Mac à puce Apple. Vos documents restent sur votre ordinateur.",
    "button": "Télécharger la v{v} pour Mac (.dmg)",
    "h": "StarkLLM pour Mac (première version)",
    "os": "macOS {v} ou plus récent",
    "chip": [
      "Processeur",
      "Puce Apple (M1 ou plus récent). Les Mac Intel ne sont pas pris en charge."
    ],
    "ollama": [
      "Également nécessaire",
      "Ollama, qui fait fonctionner les modèles d’IA (ollama.com)"
    ],
    "install": "Installation sur Mac : ouvrez le fichier .dmg et faites glisser StarkLLM dans Applications. L’application est signée et vérifiée par Apple.",
    "notYet": "Pas encore sur Mac : les tâches web dans la fenêtre de navigateur de StarkLLM, le terminal, les connexions qui lancent un programme, l’enregistrement du son du Mac pendant une réunion et l’installation automatique des mises à jour. StarkLLM vous signale une nouvelle version et ouvre la page de téléchargement.",
    "size": "Taille du fichier pour Mac",
    "file": "image disque pour Mac",
    "verify": "Vérifiez dans Terminal sur le Mac :",
    "terminal": "Sur Mac, installez StarkLLM avec le fichier .dmg de la page de téléchargement.",
    "desc": "Téléchargez StarkLLM {v} pour Windows et Mac : un assistant IA gratuit et open source qui répond à partir de vos documents. Installeur et SHA-256.",
    "winButton": "Télécharger la v{v} pour Windows (.exe)",
    "termText": "Une ligne dans Terminal télécharge la dernière version depuis GitHub, vérifie sa somme SHA-256, sa signature Apple et la vérification par Apple, et seulement ensuite copie StarkLLM dans Applications.",
    "swap": [
      [
        "Windows 10 et 11, 64 bits.",
        "Windows et Mac."
      ],
      [
        "· Windows 10 et 11 ·",
        "· Windows et Mac ·"
      ]
    ],
    "featuresNote": "Les tâches web et le terminal ne sont pas encore sur Mac.",
    "metaSwap": [
      "PC Windows",
      "PC Windows ou votre Mac"
    ],
    "faqQ": "Existe-t-il une version pour Mac ?",
    "heroMac": "Télécharger pour Mac",
    "heroAny": "Télécharger gratuitement",
    "metaMac": "Mac à puce Apple"
  }
};
