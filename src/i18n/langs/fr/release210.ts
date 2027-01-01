// StarkLLM 2.10 (fr): news pill, manual section, help note, three new help problems and feature points, written from
// the merged changes since 2.9.2 and the app's own help (frontend/help/en), and the changelog entry
// (title, notes) from the release notes (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.10.0 or newer (src/i18n/release281.ts).
export default {
  "tag": "Nouveau dans la 2.10",
  "pill": "Parlez avec StarkLLM, traduisez des courriers, remplissez des formulaires",
  "title": "Parlez avec StarkLLM, revenez en arrière dans une conversation, et une zone de message qui demande d’abord",
  "notes": "- **Parler.** Maintenez un bouton, parlez et écoutez la réponse. StarkLLM met par écrit ce que vous avez dit, l’affiche un instant pour que vous puissiez annuler, et lit la réponse à voix haute pendant qu’elle s’écrit. Vous pouvez arrêter la voix en parlant. Au début, StarkLLM dit qu’il est une IA, et le panneau affiche « Voix d'ordinateur » pendant qu’il parle. Parler lit la même réponse que la conversation, avec chaque nombre tel qu’il est écrit. Cela fonctionne aussi avec un clavier et un lecteur d’écran. La voix fonctionne sur votre ordinateur.\n- **Revenir en arrière dans une conversation.** « Revenir jusqu'ici » met les messages suivants dans la corbeille, et « Annuler » les ramène. « Nouveau chat à partir d'ici » copie la conversation jusqu’à un message et continue à partir de là.\n- **Conversation temporaire.** Une conversation qui n’est pas enregistrée. Elle n’est dans aucune liste, recherche ou sauvegarde, elle ne lit ni n’écrit jamais dans la mémoire, et elle est supprimée définitivement quand vous la fermez.\n- **Un mot de passe dans la conversation.** Quand un message contient un mot de passe, un code PIN, un code ou un numéro de carte, la zone de message demande avant de l’envoyer. « Mémoriser » demande avant de garder un tel texte. Un IBAN n’arrête pas un message, et il n’est jamais gardé en mémoire.\n- **Numériser depuis un scanner réseau.** StarkLLM trouve un scanner sur votre réseau domestique (eSCL), le vérifie et numérise un courrier directement dans la boîte de réception. Un scanner enregistré peut être supprimé. Plusieurs pages forment un seul PDF. Les textes du scanner sont plus simples, dans toutes les langues.\n- **Téléphone : un courrier de plusieurs pages.** L’ordinateur peut réunir les photos d’un courrier en un seul PDF. Les applications pour téléphone l’utiliseront dans une version ultérieure.\n- **Téléphone : le bon courrier.** Une question posée depuis le téléphone reçoit une réponse à partir du courrier que vous venez d’envoyer ou de montrer, et non d’un autre. Cela vaut aussi quand vous joignez un courrier dans une conversation ou l’y photographiez, et quand plusieurs nouveaux courriers arrivent ensemble.\n- **Téléphone : et aussi.** Le téléphone affiche les échéances et les conseils des 30 prochains jours, et les rappels arrivent aussi quand l’ordinateur est éteint. Un nouveau téléphone n’est associé qu’après que vous avez appuyé sur « Autoriser » sur l’ordinateur, et le téléphone et l’ordinateur affichent les mêmes six chiffres. Le certificat de l’ordinateur est renouvelé sans nouvelle association. Hors de chez vous, « Injoignable » s’affiche en moins de 15 secondes et dit pourquoi.\n- **Parler : un microphone sans son.** Si le microphone ne s’ouvre pas ou ne donne aucun son, Parler termine maintenant le tour avec un message au lieu d’attendre. Si vous avez relâché le bouton avant que le microphone soit ouvert, le panneau dit pourquoi.\n- **Parler : un modèle vocal qui fait beaucoup d’erreurs.** Avant votre premier tour, Parler vous dit quand le modèle vocal fait beaucoup d’erreurs dans votre langue (persan, arabe et maintenant hindi). Un meilleur modèle est à un clic (**Télécharger**). Il n’est téléchargé que si vous dites oui.\n- **Téléphone : scanner le code.** L’appareil photo d’Android lit plus facilement le code d’association, et après 10 secondes sans résultat, l’application dit quoi essayer : baisser la luminosité de l’écran de l’ordinateur, ou fermer l’appareil photo et coller le lien. Si l’ordinateur n’a pas accepté le téléphone, **Scanner à nouveau** rouvre l’appareil photo. L’appareil photo ne s’ouvre que lorsque vous appuyez, pas de lui-même.\n- **Téléphone : l’appareil photo de l’iPhone pour le code.** L’appareil photo de l’iPhone fait la mise au point au milieu de l’image, zoome un peu pour que vous n’ayez pas à tenir le téléphone aussi près, et mesure la lumière sur le code. Après 10 secondes sans résultat, la page dit quoi essayer : montrer le code en entier, à environ 30 cm, baisser la luminosité de l’écran de l’ordinateur ou coller le lien.\n- **Des rappels avant les échéances.** La page d’accueil affiche une carte pour chaque échéance, avec un bouton « Terminé ». StarkLLM signale aussi le dernier jour pour résilier un contrat et compte les jours ouvrés avant la dernière étape. Vous pouvez réactiver les conseils pour un courrier depuis la liste des échéances.\n- **Un calendrier des échéances.** Les échéances peuvent s’afficher en liste ou en calendrier. Le calendrier remonte jusqu’à deux mois en arrière. Le persan utilise le calendrier solaire hégirien.\n- **Corrections de « Mémoriser ».** Un souvenir enregistré garde l’espace de travail et la conversation de son message, même quand vous ouvrez une autre conversation avant de l’enregistrer. Quand la mémoire est désactivée, « Mémoriser » le dit et propose de l’activer. Dans un nouvel espace de travail, la mémoire est désactivée jusqu’à ce que vous l’activiez.\n- **Tickets de caisse et dates.** Un ticket seul sur un scanner est lu une deuxième fois avec un léger renforcement du contraste, et StarkLLM y trouve beaucoup plus d’informations. Une date qui commence par l’année et n’a pas de mois au milieu, comme 1305/21/06, est signalée comme difficile à lire. Les lignes à côté d’un logo plein sont lues, si bien que l’expéditeur n’est plus perdu. Les tests de lecture comprennent davantage de courriers en français, espagnol, italien, chinois et japonais, ainsi que des tickets de magasin.\n- **Des réponses plus rapides sur les petits ordinateurs.** Un petit ordinateur garde le modèle de conversation chargé entre les questions, fait une seule recherche par question pour les documents, les souvenirs et les anciennes conversations, et réutilise la conversation pour les demandes annexes. Le résumé de la conversation est fait avant la réponse. De nombreuses demandes à la fois ne s’attendent plus les unes les autres. Si un modèle ne dit rien pendant dix minutes pendant son chargement, la page s’arrête et le dit.\n- **Le modèle qui convient à votre langue.** StarkLLM répond avec le modèle d’IA de votre ordinateur qui écrit le mieux la langue de votre message. Il choisit seulement parmi les modèles déjà présents et ne télécharge rien. Un interrupteur dans les paramètres désactive cela, et un modèle que vous avez choisi vous-même reste. Un conseil affiché une seule fois indique un meilleur modèle qui n’est pas installé. Les nouvelles installations sur les petits ordinateurs reçoivent un modèle qui écrit mieux l’arabe et le japonais.\n- **Traduire un courrier.** L’original et une traduction en mots simples sont côte à côte. StarkLLM vérifie les montants, les dates et les noms dans chaque paragraphe.\n- **Formulaires PDF.** StarkLLM montre les cases d’un formulaire PDF et explique « Que dois-je mettre ici ? ». Les informations qu’il connaît remplissent les cases, et vous pouvez imprimer le formulaire rempli.\n- **Verrouiller StarkLLM.** L’application peut demander Windows Hello (Touch ID sur un Mac) au démarrage et après votre absence. C’est désactivé par défaut. Si Windows Hello ne peut pas du tout être utilisé (supprimé, désactivé ou en panne), la page de verrouillage indique que StarkLLM s’ouvre aussi après que vous avez verrouillé l’ordinateur (touche Windows + L) et que vous vous êtes reconnecté à Windows.\n- **Nouvelles langues.** Le russe, le hindi et l’indonésien, dans l’application, dans l’aide et sur Android. Android parle aussi le portugais du Portugal, et dix textes qui montraient encore des mots brésiliens sont maintenant en portugais du Portugal.\n- **Dire « ordinateur », pas « PC ».** L’application, les applications pour téléphone et l’aide disent maintenant « ordinateur ». La ligne sur la confidentialité dit : « StarkLLM n'envoie rien tant que vous n'activez pas une fonction en ligne. »\n- **Signaler cette réponse.** Vous pouvez signaler une réponse depuis l’ordinateur et depuis Android. Le signalement reste sur l’ordinateur.\n- **Aide.** « Que puis-je faire d'autre ? » dans le centre d’aide renvoie vers les tâches web, n8n et votre téléphone. De nouvelles pages d’aide sur Parler, le clavier et le lecteur d’écran, les formulaires, la mémoire, la conversation temporaire, la numérisation, les questions sur le terminal et les versions de n8n. Une page « Nouveautés de StarkLLM 2.10 » énumère les changements en mots simples.\n- **Connexions.** Une page avec une liste vérifiée : chaque entrée indique ses plateformes. Paperless-ngx, Nextcloud et Heure sont nouveaux, et MarkItDown et Docling peuvent être installés. Un outil ne reçoit que les fichiers des dossiers que vous avez choisis. Chaque installation vous demande d’abord. Un Nextcloud sur internet a besoin de https.\n- **Des questions avant les étapes.** Les tâches web et les outils utilisent une même carte de confirmation pour les étapes risquées. La question sur une commande de terminal montre la commande elle-même, ses parties et les caractères cachés. « Autoriser pour cette tâche » n’est proposé que pour les commandes qui ne font que regarder un projet Git. Les tâches web sont plus prudentes avec les pages web.\n- **n8n.** StarkLLM vous demande d’utiliser une version actuelle de n8n et de la tenir à jour.\n- **De meilleures réponses.** Une réponse qui se passe mal a droit à un essai ciblé de plus. Une réponse sur un courrier frauduleux ne conseille jamais ce que le courrier demande. Un montant vient uniquement du courrier sur lequel porte votre question, et le nom court d’un organisme trouve son nom complet. Les montants suivent la langue de l’application. Un avis sur StarkLLM reçoit une réponse à partir de ses propres informations, sans recherche sur le web. Les mots d’objet en persan et en arabe donnent son nom au courrier.\n- **Longues conversations.** Vos consignes permanentes restent à l’arrière-plan et ne sont pas répétées dans les réponses.\n- **Les dates en russe et en hindi.** Dans les courriers en russe et en hindi, le jour est lu en premier, comme dans la plus grande partie de l’Europe.\n- **Un plantage pendant une mise à jour.** Si l’ordinateur s’arrête au milieu d’une écriture, StarkLLM démarre quand même ensuite. La copie de vos données faite avant une mise à jour est d’abord écrite sous un nom provisoire, si bien qu’une copie interrompue ne passe jamais pour une copie terminée.\n- **Un démarrage plus rapide.** Le moteur de StarkLLM démarre environ 3,5 secondes plus vite, car ses plus grandes vérifications pour les courriers frauduleux ne sont préparées que lorsque le premier courrier en a besoin.\n- **Base de données occupée.** Quand une autre partie de StarkLLM est en train d’enregistrer, une demande attend maintenant jusqu’à 30 secondes au lieu d’échouer après 5.\n- **Mac : plus de blocage.** Une question de macOS sur le trousseau ne bloque plus StarkLLM.\n- **Mac : les téléphones restent associés.** Si vous n’avez pas encore répondu à la question sur le trousseau, ou si vous répondez « Ne pas autoriser », StarkLLM garde le certificat de la liaison avec le téléphone. Vos téléphones restent associés et n’ont pas besoin d’être associés de nouveau.\n- **Supprimer définitivement.** Les données que vous supprimez définitivement sont écrasées dans la base de données, et pas seulement marquées comme libres. Le premier démarrage après la mise à jour réécrit la base de données une fois, après en avoir fait une copie et seulement s’il y a assez d’espace libre sur le disque. L’écran de démarrage le dit, et cela peut prendre quelques minutes. Dans un espace de travail partagé, l’activité affiche « un document supprimé » au lieu du nom d’un document que vous avez supprimé définitivement. Si la réécriture échoue, par exemple faute de place, elle est tentée encore une fois une semaine plus tard et non à chaque démarrage, et la copie faite pour elle ne remplace jamais la copie faite avant une mise à jour.\n- **29 février.** Une phrase sur le 29 février sans année, par exemple à propos des années bissextiles, ne reçoit plus de ligne de correction erronée.\n- **Parler : les premiers mots sont gardés.** Quand vous parlez par-dessus la voix, les premiers mots que vous dites ne sont plus perdus : ils sont envoyés avec le reste de votre tour.\n- **Parler : la pause.** « Envoyer quand j’arrête de parler » attend 1,2 seconde de silence dans toutes les langues, si bien qu’une pause pour réfléchir n’envoie plus votre tour trop tôt.\n- **Formulaires PDF : vos cases restent remplies.** Les valeurs que vous avez saisies restent quand vous faites « Retour aux cases » puis revenez. « Enregistrer la copie remplie » répond tout de suite, même sur un ordinateur lent.\n- **Téléphone : le code est plus facile à lire.** Le code d’association dans Paramètres → Téléphone est plus grand et placé sur une bordure blanche, même avec le thème sombre.\n- **Téléphone : parti et revenu.** Une application ouverte sur le téléphone remarque en 15 secondes environ que l’ordinateur est parti ou revenu. Si l’ordinateur a retiré le téléphone, l’application dit qu’il n’est plus associé.\n- **Téléphone : un document dans une conversation.** Sur Android, un document que vous joignez dans une conversation s’affiche comme une petite étiquette au-dessus de la zone de message jusqu’à ce que la réponse soit arrivée. Sur l’iPhone, il part avec votre prochaine question, comme sur Android.\n- **iPhone : des textes relus.** 26 textes de l’application iPhone en espagnol, français, italien, turc, arabe, persan, chinois et japonais ont été corrigés, par exemple des noms de boutons et de réglages qui différaient de l’application.\n- **iPhone : VoiceOver et grand texte.** VoiceOver lit le mois d’une date en toutes lettres. Avec un grand texte, Lucy et le point d’une échéance grandissent, et les titres des conversations ne sont pas coupés.\n- **Signaler cette réponse, sur le téléphone.** Un signalement fait ou retiré sur le téléphone apparaît dans la conversation ouverte sur l’ordinateur en 20 secondes environ.\n- **Menus.** Les menus sous la première réponse s’affichent au-dessus des boutons à côté de la conversation.\n- **Le journal ne nomme aucun document.** Le journal du moteur désigne un document uniquement par un numéro, et non par son nom. Le journal du moteur sans Docker ne conserve que ses trois derniers démarrages.\n- **Petits ordinateurs : le résumé attend.** Sur un petit ordinateur, le résumé d’une longue conversation est fait quand la conversation est au calme, si bien qu’il ne fait plus concurrence à votre prochaine question.\n- **Russe, hindi et indonésien : la zone de message demande d’abord.** La vérification faite avant qu’un code PIN, un code à usage unique ou un mot de passe soit envoyé ou enregistré connaît maintenant les mots qui les désignent en russe, en hindi et en indonésien.\n- **Téléphone : un réseau public.** Quand Windows indique que votre réseau domestique est « Public », Paramètres → Téléphone propose un bouton qui ouvre les paramètres réseau de Windows. StarkLLM n’y change rien lui-même.\n- **Android : plus facile à toucher.** Chaque bouton de l’application Android offre au moins 48 dp à toucher, même quand l’affichage est agrandi. L’apparence reste la même.\n- **Téléphone : les photos d’un courrier.** Un courrier composé de plusieurs photos venant du téléphone n’est plus refusé par l’ordinateur quand la liaison avec le téléphone le laisse passer.\n- **Scanner : les pages PDF.** Les pages d’un PDF qui viennent d’un scanner sont lues une par une et à une taille limitée, et une session ne contient que le nombre de pages qu’elle autorise. Un PDF endommagé donne une erreur du scanner au lieu d’un plantage.\n- **La parole.** La bibliothèque audio du moteur est fixée à la version qui fonctionne avec le modèle vocal, si bien qu’une version plus récente ne peut plus arrêter la parole.\n- **Prendre soin de vos données au quotidien.** StarkLLM copie une base de données plus ancienne avant que cette version la modifie. Un test de sauvegarde vérifie exactement les données de recherche enregistrées. Il n’y a jamais un deuxième moteur sur les mêmes données. L’icône dans la zone de notification dit que « Confidentiel » n’envoie aucun document à l’extérieur.\n- **Code source des parties GPL.** Les versions exactes, l’offre écrite et les fichiers source accompagnent chaque version.\n- **Thèmes.** Le contraste de chaque thème est vérifié tel qu’il est dessiné, et corrigé là où il était faible.\n- De nombreuses petites corrections.\n\nVos documents et vos conversations restent tels quels.",
  "manual": {
    "nav": "Nouveau dans la 2.10",
    "h2": "Nouveau dans la 2.10",
    "intro": "Avec StarkLLM 2.10, vous pouvez parler avec StarkLLM et écouter la réponse, lire un courrier à côté de sa traduction dans votre langue, vous faire aider pour un formulaire PDF et numériser un courrier directement dans la boîte de réception. Tout ce qui était nouveau dans la 2.9 (ci-dessous) en fait toujours partie.",
    "list": "- **Parler.** Maintenez un bouton, parlez et écoutez la réponse. Votre voix est mise par écrit sur votre ordinateur et n’est pas conservée. StarkLLM dit toujours que sa voix est une voix d’IA.\n- **Traduire un courrier.** Dans l’aperçu, **Traduire** affiche côte à côte le courrier et une traduction en mots simples, paragraphe par paragraphe. Seul un modèle sur votre ordinateur traduit. C’est l’original qui compte.\n- **Formulaires PDF.** StarkLLM dresse la liste des cases d’un formulaire et explique chacune avec **Que dois-je mettre ici ?**. **Remplir** propose seulement ce qu’il connaît grâce à votre mémoire et dit d’où cela vient. Ensuite, enregistrez ou imprimez le formulaire.\n- **Numériser un courrier.** Dans la **Boîte de réception**, un scanner de votre réseau domestique numérise directement dans StarkLLM. Toutes les pages forment un seul PDF.\n- **Conversation temporaire.** Une conversation qui n’est ni enregistrée ni mémorisée. Elle disparaît quand vous la fermez.\n- **Revenir en arrière dans une conversation.** **Revenir jusqu'ici** retire les messages suivants, et **Nouveau chat à partir d'ici** commence une nouvelle conversation à cet endroit. Les messages retirés vont dans la corbeille.\n- **Verrouiller StarkLLM avec Windows Hello.** Désactivé par défaut. Tant que StarkLLM est verrouillé, vos conversations restent cachées et votre téléphone ne peut pas l’utiliser.\n- **Les échéances en calendrier.** Les échéances peuvent s’afficher en liste ou en calendrier, en persan avec le calendrier persan.\n- **Une question avant d’envoyer un secret.** Quand un message ressemble à un mot de passe, un code PIN, un code, un numéro de carte ou un IBAN, StarkLLM demande avant de l’envoyer."
  },
  "help": "Nouveau dans la 2.10 : Parler, la traduction d’un courrier, les formulaires PDF, le bouton de numérisation dans la boîte de réception, la conversation temporaire et le verrouillage avec Windows Hello. Le centre d’aide de l’application (F1) explique chacune de ces fonctions. Sa page « Nouveautés de StarkLLM 2.10 » énumère les changements en mots simples.",
  "problems": {
    "h": "Nouveau dans la 2.10",
    "items": [
      {
        "q": "29. Parler ne m’entend pas, ou je n’entends aucune réponse",
        "cause": "Parler a besoin du microphone, d’un modèle vocal sur votre ordinateur et d’une voix pour la langue de la réponse. Sans voix pour cette langue, la réponse est seulement écrite.",
        "fix": [
          "Autorisez le microphone pour StarkLLM dans les paramètres de Windows (Confidentialité > Microphone) ou, sur un Mac, dans les Réglages Système (Confidentialité et sécurité > Microphone).",
          "Maintenez le bouton pendant tout le temps où vous parlez, ou activez « Toucher pour commencer et arrêter ». Un appui beaucoup trop court est ignoré.",
          "Vérifiez que « Lire les réponses à voix haute » est activé. Ajoutez une voix dans Paramètres > Apparence et langue > Langues.",
          "Si la voix s’interrompt elle-même, utilisez un casque ou désactivez « Interrompre en parlant »."
        ]
      },
      {
        "q": "30. « Aucun scanner trouvé »",
        "cause": "Le scanner et l’ordinateur doivent être sur le même réseau domestique, et l’interrupteur de confidentialité doit être sur « Connecté ». Certains scanners ne répondent pas à la recherche.",
        "fix": [
          "Allumez le scanner et sortez-le de veille. Vérifiez qu’il n’est pas sur un réseau invité.",
          "Placez l’interrupteur de confidentialité, en haut, sur « Connecté ».",
          "Saisissez l’adresse du scanner (par exemple 192.168.1.40) et choisissez « Ajouter un scanner ». L’adresse figure sur l’écran du scanner ou dans la liste des appareils de votre routeur.",
          "Si votre scanner ne peut pas numériser par le réseau, faites-le enregistrer dans un dossier et ajoutez ce dossier dans Paramètres > Documents et lettres > Courriers depuis un dossier."
        ]
      },
      {
        "q": "31. « Pour traduire, il faut un modèle qui fonctionne sur cet ordinateur »",
        "cause": "StarkLLM traduit un courrier uniquement avec un modèle d’IA sur votre ordinateur, jamais avec un modèle dans le cloud.",
        "fix": [
          "Choisissez dans le Hub de modèles un modèle qui fonctionne sur cet ordinateur, puis appuyez de nouveau sur « Traduire ».",
          "Un très long courrier est traduit par parties. « Arrêter » met fin à la traduction ; ce qui est déjà traduit reste."
        ]
      }
    ]
  },
  "features": {
    "documents": [
      {
        "k": "Traduire un courrier",
        "v": "Appuyez sur « Traduire » dans l’aperçu : le courrier et une traduction en mots simples s’affichent côte à côte, paragraphe par paragraphe. Les montants, les dates et les IBAN sont comparés avec l’original. Seul un modèle sur votre ordinateur traduit, et c’est l’original qui compte."
      },
      {
        "k": "Formulaires PDF",
        "v": "StarkLLM dresse la liste des cases d’un formulaire PDF et explique chacune en mots simples avec « Que dois-je mettre ici ? ». « Remplir » propose seulement ce qu’il connaît grâce à votre mémoire et dit d’où cela vient. Les numéros fiscaux, d’identité et bancaires, vous les saisissez vous-même. Ce que vous avez saisi reste quand vous retournez aux cases. Ensuite, enregistrez ou imprimez le formulaire."
      },
      {
        "k": "Revenir en arrière dans une conversation",
        "v": "« Revenir jusqu'ici » retire les messages suivants d’une conversation, et « Nouveau chat à partir d'ici » commence une nouvelle conversation à cet endroit. Les messages retirés vont dans la corbeille et peuvent être récupérés."
      },
      {
        "k": "Supprimer définitivement",
        "v": "Les données que vous supprimez définitivement sont écrasées dans la base de données, et pas seulement marquées comme libres. Le premier démarrage après la mise à jour réécrit la base de données une fois, après en avoir fait une copie et seulement s’il y a assez d’espace libre sur le disque. Cela peut prendre quelques minutes."
      }
    ],
    "privacy-switch": [
      {
        "k": "Conversation temporaire",
        "v": "Pour une question dont rien ne doit rester : une conversation temporaire n’est ni enregistrée, ni mémorisée, ni trouvée par la recherche. Elle disparaît quand vous la fermez."
      },
      {
        "k": "Verrouillage avec Windows Hello",
        "v": "Désactivé par défaut. StarkLLM demande Windows Hello au démarrage et après une absence. D’ici là, vos conversations restent cachées et votre téléphone ne peut pas utiliser StarkLLM. Le verrouillage cache StarkLLM ; il ne chiffre rien. Si Windows Hello ne peut pas du tout être utilisé, StarkLLM s’ouvre aussi après que vous avez verrouillé l’ordinateur (touche Windows + L) et que vous vous êtes reconnecté à Windows."
      }
    ],
    "inbox": [
      {
        "k": "Les échéances en calendrier",
        "v": "Affichez les échéances en liste ou en calendrier. En persan, le calendrier utilise les mois persans."
      },
      {
        "k": "Une carte par échéance",
        "v": "La page d’accueil affiche une carte pour chaque échéance qui approche, avec un bouton « Terminé »."
      }
    ],
    "safety": [
      {
        "k": "Une question avant d’envoyer un secret",
        "v": "Quand un message ressemble à un mot de passe, un code PIN, un code, un numéro de carte ou un IBAN, StarkLLM demande avant de l’envoyer."
      }
    ],
    "scans": [
      {
        "k": "Numériser un courrier",
        "v": "Dans la Boîte de réception, un scanner de votre réseau domestique numérise directement dans StarkLLM, sans pilote à installer. Toutes les pages forment un seul PDF. L’interrupteur de confidentialité doit être sur « Connecté », et les pages vont uniquement du scanner à votre ordinateur."
      }
    ],
    "voice": [
      {
        "k": "Parler",
        "v": "Maintenez un bouton, parlez et écoutez la réponse. Votre voix est mise par écrit sur votre ordinateur et n’est pas conservée. Vous pouvez arrêter la voix avec Esc ou en parlant. StarkLLM dit toujours que sa voix est une voix d’IA, pas une personne."
      },
      {
        "k": "Parlez à votre façon",
        "v": "Maintenez le bouton ou la barre d’espace, ou touchez une fois pour commencer et une fois pour envoyer. « Envoyer quand j’arrête de parler » et « Toujours confirmer avant d’envoyer » se trouvent dans les paramètres de la conversation vocale. Parler fonctionne avec le clavier et avec un lecteur d’écran."
      },
      {
        "k": "La réponse telle qu’elle est écrite",
        "v": "Parler lit la même réponse que la conversation, avec chaque montant, chaque date et chaque nombre tels qu’ils sont écrits. Un IBAN est lu par groupes de quatre. Une longue réponse s’arrête à un bon endroit, et « Lire la suite » continue."
      },
      {
        "k": "Toujours une voix d’ordinateur",
        "v": "Au début, Parler dit que sa voix est une voix d’IA, et le panneau affiche « Voix d'ordinateur » pendant qu’il parle. Si le microphone ne donne aucun son, Parler termine le tour avec un message. Ces avis ne peuvent pas être désactivés."
      }
    ]
  },
  "phone": {
    "h2": "Nouveau sur le téléphone avec la 2.10",
    "items": [
      {
        "icon": "key",
        "title": "Une association que vous autorisez",
        "text": "Le téléphone et l’ordinateur affichent les mêmes six chiffres, et un téléphone n’est associé qu’après que vous avez appuyé sur « Autoriser » sur l’ordinateur. Le code sur l’ordinateur est plus grand et placé sur une bordure blanche, et l’appareil photo ne s’ouvre que lorsque vous appuyez. Si l’appareil photo ne lit pas le code en 10 secondes, l’application dit quoi essayer."
      },
      {
        "icon": "calendar",
        "title": "Des rappels même ordinateur éteint",
        "text": "Le téléphone garde les échéances et les conseils des 30 prochains jours, si bien que les rappels arrivent même quand l’ordinateur est éteint. Aucun compte cloud n’est utilisé."
      },
      {
        "icon": "doc",
        "title": "Le bon courrier",
        "text": "Une question posée depuis le téléphone reçoit une réponse à partir du courrier que vous venez d’envoyer ou de montrer, aussi quand vous photographiez un courrier dans une conversation."
      },
      {
        "icon": "home",
        "title": "C’est clair quand la connexion est impossible",
        "text": "Hors de chez vous, l’application affiche « Injoignable » en moins de 15 secondes et dit pourquoi, et elle remarque aussi vite quand l’ordinateur est revenu. Si l’ordinateur a retiré le téléphone, l’application le dit. L’ordinateur renouvelle son certificat sans nouvelle association."
      },
      {
        "icon": "chat",
        "title": "Un document dans une conversation",
        "text": "Un document que vous joignez dans une conversation part avec votre prochaine question, sur Android et sur l’iPhone. Un signalement sur une réponse, fait sur le téléphone, apparaît sur l’ordinateur en 20 secondes environ."
      },
      {
        "icon": "phone",
        "title": "iPhone : VoiceOver et grand texte",
        "text": "VoiceOver lit le mois d’une date en toutes lettres. Avec un grand texte, Lucy et le point d’une échéance grandissent, et les titres des conversations ne sont pas coupés."
      },
      {
        "icon": "globe",
        "title": "Plus de langues",
        "text": "L’application Android parle maintenant aussi le russe, le hindi, l’indonésien et le portugais du Portugal."
      }
    ],
    "pairNote": "Depuis la 2.10, le téléphone et l’ordinateur affichent ensuite les mêmes six chiffres. S’ils sont identiques, appuyez sur « Autoriser » sur l’ordinateur."
  }
};
