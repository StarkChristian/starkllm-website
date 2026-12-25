// StarkLLM 2.0.0 to 2.7.0 (fr): short changelog entries in simple words, written from the release notes of the app.
// English source: the full release notes (src/data/RELEASE_NOTES.md). Used by translatedNotes() in src/i18n/release281.ts.
export default {
  "2.7.0": {
    "title": "Arabe, persan, chinois et japonais, une nouvelle apparence, et installation depuis le terminal",
    "notes": "- **Quatre nouvelles langues dans l’appli.** Arabe, persan, chinois et japonais. L’arabe et le persan se lisent de droite à gauche.\n- **Des courriers dans ces langues.** Les dates, les montants, les expéditeurs et les échéances en sont lus aussi.\n- **Dates persanes.** L’interface en persan affiche des dates en hégire solaire, avec la date grégorienne à côté de chaque échéance.\n- **Un nouveau logo et de nouvelles couleurs.**\n- **Installation depuis le terminal** sous Windows, avec un SHA-256 vérifié.\n- **Conversation et outils.** Une zone de saisie plus simple avec un seul « + ». Un outil ne s’exécute qu’après votre clic sur « Confirmer et exécuter ».\n\nÀ savoir : sur les photos de courriers dans ces quatre langues, la date du courrier peut être prise pour une date limite. Comparez les dates avec le papier."
  },
  "2.6.1": {
    "title": "Des avertissements plus clairs, les bons totaux, des thèmes clairs plus lisibles",
    "notes": "- **Des étiquettes plus calmes.** Un courrier contenant une note adressée aux assistants IA reçoit une note tranquille « à vérifier avant de payer ». Les courriers avec de vrais signes d’arnaque gardent l’avertissement rouge.\n- **Le bon total.** La boîte de réception affiche d’abord le total d’une facture. Un prix à l’unité n’est plus pris pour le montant à payer.\n- **Plus de longue attente.** Quand l’IA de votre PC est occupée, une question ne reste plus bloquée pendant des minutes.\n- **Les thèmes clairs** sont plus faciles à lire."
  },
  "2.6.0": {
    "title": "Votre téléphone, même loin de chez vous",
    "notes": "- **Le téléphone loin de chez vous.** Si vous l’activez, l’appli Android joint votre PC depuis n’importe quel réseau. Les questions, les réponses et les documents sont chiffrés de bout en bout. Le relais entre les deux ne peut pas les lire. Désactivé par défaut.\n- **Le navigateur des tâches web** a une barre d’adresse et les boutons d’un navigateur normal.\n- **Des réponses plus fiables.** Les tâches web n’ajoutent pas d’horaires d’ouverture, de prix ou de numéros de téléphone qu’aucune page n’a montrés.\n- **Recherche web.** Si un moteur de recherche ne répond pas, le suivant est interrogé."
  },
  "2.5.0": {
    "title": "StarkLLM fait des tâches pour vous, sur le web et dans vos fichiers",
    "notes": "- **Tâches web.** StarkLLM ouvre sa propre fenêtre de navigateur et fait une tâche sur des sites web, par exemple trouver un vol pas cher. Vous voyez chaque étape. Il demande avant d’acheter, de réserver, de payer, d’envoyer ou de supprimer quoi que ce soit. Les connexions et les paiements restent toujours à vous.\n- **Terminal : de l’aide pour le code.** Dans un dossier de projet que vous choisissez, StarkLLM lit et modifie des fichiers et lance des commandes. Vous voyez chaque modification d’abord, et chaque commande ne s’exécute qu’après votre accord.\n- **Poser une question sur une image.** Collez une capture d’écran ou une photo, et un modèle sur votre PC répond.\n- **Des enregistrements en documents.** Les réunions et les mémos vocaux sont écrits sur votre PC, puis vous pouvez les interroger.\n- **Comparer deux modèles**, et enregistrer une conversation en Word ou en PDF.\n- **Vos propres serveurs d’outils (MCP)**, chaque outil désactivé tant que vous ne l’activez pas.\n\nLes tâches web et le terminal fonctionnent mieux avec un modèle plus grand (14B ou plus)."
  },
  "2.4.0": {
    "title": "Votre téléphone s’y met (aperçu)",
    "notes": "- **Votre téléphone Android (aperçu).** Associez l’appli StarkLLM pour Android à votre PC avec un code QR. Interrogez vos documents, envoyez des photos de courriers et voyez vos échéances depuis le téléphone. Les documents et le modèle d’IA restent sur le PC. Le téléphone ne se connecte que dans votre réseau domestique, de façon chiffrée. Désactivé par défaut.\n- **Un premier démarrage plus calme.** Les deux premières questions n’apparaissent plus en même temps.\n\nCette version n’a pas été publiée seule. Elle fait partie de la 2.5.0."
  },
  "2.3.0": {
    "title": "Des livres entiers, des livres numériques et des réponses plus rapides sur plus de PC",
    "notes": "- **Des questions sur un document entier.** Pour les gros documents, StarkLLM écrit de courts résumés en arrière-plan, chapitre par chapitre. Il peut donc répondre à « Comment le livre se termine-t-il ? ». Il travaille lentement et doucement, pour qu’un portable ne chauffe pas.\n- **Livres numériques et présentations.** Les livres EPUB et les fichiers PowerPoint peuvent être lus. Les livres numériques protégés contre la copie sont refusés avec un message clair.\n- **Plus rapide sur les PC sans carte NVIDIA.** Le circuit graphique intégré du PC sert aussi à l’IA.\n- **Des réponses plus faciles à vérifier.** Les sources n’indiquent que les documents utilisés par une réponse."
  },
  "2.2.1": {
    "title": "Plus besoin de Docker",
    "notes": "- **Docker Desktop n’est plus nécessaire.** StarkLLM apporte son propre moteur dans l’installateur. Installer, démarrer, c’est tout. Seuls les modèles d’IA sont téléchargés au premier démarrage.\n- **Les installations existantes passent d’elles-mêmes.** Vos conversations, vos documents et vos réglages restent tels quels.\n- **Le texte des photos et des scans** est lu aussi sans Docker.\n- **Les courriers allemands sont mieux lus.**\n\nLa 2.2.0 n’a pas été publiée. La 2.2.1 contient tout."
  },
  "2.1.2": {
    "title": "Signé par son éditeur, données protégées, échéances, plus de langues",
    "notes": "- **Signé.** L’installateur et l’appli sont signés. Windows affiche le nom de l’éditeur au lieu de « éditeur inconnu ».\n- **Protection au repos (facultative).** Vos documents et vos conversations peuvent être stockés chiffrés sur le disque.\n- **Sauvegarde chiffrée.** Un fichier de sauvegarde que vous pouvez garder où vous voulez, aussi chaque semaine et automatiquement.\n- **Échéances.** Une liste de toutes les échéances et dates de paiement trouvées dans vos courriers, avec des rappels et un fichier de calendrier.\n- **Une confidentialité vérifiable.** Une liste de toutes les connexions que fait l’appli, et un interrupteur « Entièrement hors ligne ».\n- **Plus de langues :** espagnol, français, italien et turc.\n- **Lucy, le robot assistant**, vous fait faire le tour au premier démarrage.\n\nLes 2.1.0 et 2.1.1 n’ont pas été publiées. La 2.1.2 contient tout."
  },
  "2.0.15": {
    "title": "Boîte de réception : ce qu’il y a dans chaque courrier, des dossiers par expéditeur",
    "notes": "- **Boîte de réception.** Pour chaque courrier, StarkLLM lit le genre, l’expéditeur, la date, les numéros de référence, les montants et les échéances. Cliquez sur une valeur et le courrier s’ouvre à cette ligne.\n- **Dossiers.** Les courriers d’un même expéditeur sont regroupés, l’échéance la plus proche en premier.\n- **Des mises à jour sans demande d’administrateur.** Si Windows retient une nouvelle version, StarkLLM réessaie plus tard."
  },
  "2.0.14": {
    "title": "Vos courriers d’un coup d’œil : échéances, photos de courriers, sources vérifiables",
    "notes": "- **Page d’accueil.** Vos documents les plus récents, avec les échéances et les paiements qui y figurent.\n- **Les photos et les scans de courriers** sont lus sur votre PC.\n- **Des sources vérifiables.** Cliquez sur une source pour voir les mots exacts sur lesquels repose une réponse.\n- **Des avertissements pour les faux courriers.** Un encadré rouge signale les signes d’arnaque.\n- **Un premier démarrage simple**, sans écran de compte."
  },
  "2.0.13": {
    "title": "Des réponses plus sûres, des étiquettes IA, la progression des mises à jour",
    "notes": "- **Des réponses plus sûres.** Des améliorations de sécurité dans l’affichage des réponses.\n- **Le contenu créé par l’IA est signalé**, aussi dans l’audio enregistré et les fichiers Studio.\n- **Un avertissement pour un ancien Ollama** qu’il faut mettre à jour.\n- **Les mises à jour montrent leur progression** en pourcentage.\n- **Plus de version portable.** Utilisez l’installateur ; vos données restent où elles sont."
  },
  "2.0.12": {
    "title": "Studio lit vos documents, le bon modèle dans Paramètres, des thèmes clairs vraiment clairs partout",
    "notes": "- **Studio** lit correctement les images et les fichiers Word ou Excel.\n- **Paramètres › Modèle** montre le modèle que la conversation utilise vraiment.\n- **Les thèmes clairs** sont clairs partout.\n- **Plus de l’interface en allemand.**"
  },
  "2.0.11": {
    "title": "Plus de plantages dans les messages et les thèmes, les longs courriers lus en entier, cinq nouveaux thèmes",
    "notes": "- **Des plantages corrigés** dans certains messages et dans la liste des thèmes.\n- **Les longs courriers sont lus en entier**, pour que la fin ne soit pas manquée.\n- **Un message clair quand Ollama ne tourne pas.**\n- **La recherche fonctionne hors ligne.**\n- **Cinq nouveaux thèmes** avec des motifs."
  },
  "2.0.10": {
    "title": "L’installateur ne s’arrête plus au début, interface en allemand",
    "notes": "- **L’installateur fonctionne.** Avant, certaines premières installations s’arrêtaient au bout de deux secondes sans message.\n- **StarkLLM parle allemand.** Toute l’interface existe aussi en allemand."
  },
  "2.0.9": {
    "title": "Des mises à jour qui ne s’arrêtent pas, des prix honnêtes, des mises à jour du moteur plus sûres",
    "notes": "- **Les mises à jour ne s’arrêtent plus** sous Windows 11 avec Smart App Control.\n- **Retour à l’ancien moteur** si un nouveau ne démarre pas.\n- **Les prix du marché sont réels ou ne sont pas affichés.** Fini les prix d’exemple.\n- **Un seul format de date et de nombre**, celui de l’interface."
  },
  "2.0.8": {
    "title": "Installer Ollama depuis l’appli, une vraie progression du téléchargement",
    "notes": "- **Ollama est installé pour vous** s’il manque, après vérification de sa signature.\n- **Une vraie progression du téléchargement**, avec le pourcentage et la taille."
  },
  "2.0.7": {
    "title": "Premier démarrage plus rapide, sans inscription",
    "notes": "- **Premier démarrage plus rapide.** Le moteur est téléchargé au lieu d’être construit sur votre PC.\n- **Pas d’inscription sur votre propre PC.** L’appli s’ouvre directement.\n- **La première mise à jour depuis l’appli.**"
  },
  "2.0.6": {
    "title": "Des mises à jour depuis l’appli, et les modèles que vous avez déjà",
    "notes": "- **Des mises à jour depuis l’appli** avec « Télécharger et installer ». Rien n’est téléchargé sans votre clic.\n- **Les modèles que vous avez déjà sont utilisés** s’ils conviennent à votre PC.\n- **Les heures sont affichées à l’heure locale.**\n- **Les sources n’indiquent que les fichiers cités par une réponse.**"
  },
  "2.0.5": {
    "title": "Le moteur démarre avec le Docker Desktop actuel sous Windows",
    "notes": "- **Le premier démarrage fonctionne** avec le Docker Desktop actuel.\n- **Des images peuvent être ajoutées à un espace de travail.**\n- **Une nouvelle version met aussi à jour le moteur.**"
  },
  "2.0.4": {
    "title": "Vous voyez ce qui part en ligne ; les mises à jour vous parviennent",
    "notes": "- **Vous voyez quand une question quitte votre PC**, par exemple vers un modèle dans le cloud ou vers la recherche web.\n- **Les nouvelles versions vous parviennent**, si vous autorisez la vérification une fois.\n- **Plus de types de fichiers** peuvent être ajoutés depuis la conversation, aussi en les déposant sur la fenêtre."
  },
  "2.0.3": {
    "title": "Réponses des modèles qui réfléchissent, fichiers CSV, sources",
    "notes": "- **Les modèles qui réfléchissent répondent de nouveau** (par exemple qwen3).\n- **Les fichiers CSV et texte venant d’Excel** sont lus correctement.\n- **Les sources montrent le vrai nom du fichier.**"
  },
  "2.0.2": {
    "title": "Corrections du premier démarrage",
    "notes": "- **La conversation fonctionne juste après l’installation.**\n- **Une page de démarrage plus claire** quand un modèle manque."
  },
  "2.0.1": {
    "title": "L’appli de bureau lance son propre moteur ; corrections de fiabilité, de confidentialité et de sécurité",
    "notes": "- **L’appli fonctionne sur un nouveau PC.** Elle apporte son moteur et lance tout ce dont elle a besoin.\n- **Des messages clairs** quand quelque chose manque, avec ce qu’il faut faire.\n- **Confidentialité :** les cours du marché en direct sont désactivés tant que vous ne les activez pas.\n- **De nombreuses corrections** de fiabilité et de sécurité."
  },
  "2.0.0": {
    "title": "Une appli de bureau à elle",
    "notes": "- **StarkLLM est une appli Windows** avec sa propre fenêtre, au lieu d’une page dans le navigateur.\n- **Des dossiers de conversations** pour garder vos conversations en ordre.\n- **Exporter une conversation** en Markdown, JSON, HTML ou texte.\n- **Huit thèmes** au choix."
  }
};
