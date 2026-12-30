// StarkLLM 2.10 (fr): news pill, manual section, help note, three new help problems and feature points, written from
// the merged changes since 2.9.2 and the app's own help (frontend/help/en). The changelog entry (title, notes) comes
// with the release notes. Nothing of it shows before the GitHub release is 2.10.0 or newer (src/i18n/release281.ts).
export default {
  "tag": "Nouveau dans la 2.10",
  "pill": "Parlez avec StarkLLM, traduisez des courriers, remplissez des formulaires",
  "manual": {
    "nav": "Nouveau dans la 2.10",
    "h2": "Nouveau dans la 2.10",
    "intro": "Avec StarkLLM 2.10, vous pouvez parler avec StarkLLM et écouter la réponse, lire un courrier à côté de sa traduction dans votre langue, vous faire aider pour un formulaire PDF et numériser un courrier directement dans la boîte de réception. Tout ce qui était nouveau dans la 2.9 (ci-dessous) en fait toujours partie.",
    "list": "- **Parler.** Maintenez un bouton, parlez et écoutez la réponse. Votre voix est mise par écrit sur votre ordinateur et n’est pas conservée. StarkLLM dit toujours que sa voix est une voix d’IA.\n- **Traduire un courrier.** Dans l’aperçu, **Traduire** affiche côte à côte le courrier et une traduction en mots simples, paragraphe par paragraphe. Seul un modèle sur votre ordinateur traduit. C’est l’original qui compte.\n- **Formulaires PDF.** StarkLLM dresse la liste des cases d’un formulaire et explique chacune avec **Que dois-je mettre ici ?**. **Remplir** propose seulement ce qu’il connaît grâce à votre mémoire et dit d’où cela vient. Ensuite, enregistrez ou imprimez le formulaire.\n- **Numériser un courrier.** Dans la **Boîte de réception**, un scanner de votre réseau domestique numérise directement dans StarkLLM. Toutes les pages forment un seul PDF.\n- **Conversation temporaire.** Une conversation qui n’est ni enregistrée ni mémorisée. Elle disparaît quand vous la fermez.\n- **Revenir en arrière dans une conversation.** **Revenir jusqu'ici** retire les messages suivants, et **Nouveau chat à partir d'ici** commence une nouvelle conversation à cet endroit. Les messages retirés vont dans la corbeille.\n- **Verrouiller StarkLLM avec Windows Hello.** Désactivé par défaut. Tant que StarkLLM est verrouillé, vos conversations restent cachées et votre téléphone ne peut pas l’utiliser.\n- **Les échéances en calendrier.** Les échéances peuvent s’afficher en liste ou en calendrier, en persan avec le calendrier persan.\n- **Une question avant d’envoyer un secret.** Quand un message ressemble à un mot de passe, un code PIN, un code, un numéro de carte ou un IBAN, StarkLLM demande avant de l’envoyer."
  },
  "help": "Nouveau dans la 2.10 : Parler, la traduction d’un courrier, les formulaires PDF, le bouton de numérisation dans la boîte de réception, la conversation temporaire et le verrouillage avec Windows Hello. Le centre d’aide de l’application (F1) explique chacune de ces fonctions.",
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
        "v": "StarkLLM dresse la liste des cases d’un formulaire PDF et explique chacune en mots simples avec « Que dois-je mettre ici ? ». « Remplir » propose seulement ce qu’il connaît grâce à votre mémoire et dit d’où cela vient. Les numéros fiscaux, d’identité et bancaires, vous les saisissez vous-même. Ensuite, enregistrez ou imprimez le formulaire."
      },
      {
        "k": "Revenir en arrière dans une conversation",
        "v": "« Revenir jusqu'ici » retire les messages suivants d’une conversation, et « Nouveau chat à partir d'ici » commence une nouvelle conversation à cet endroit. Les messages retirés vont dans la corbeille et peuvent être récupérés."
      }
    ],
    "privacy-switch": [
      {
        "k": "Conversation temporaire",
        "v": "Pour une question dont rien ne doit rester : une conversation temporaire n’est ni enregistrée, ni mémorisée, ni trouvée par la recherche. Elle disparaît quand vous la fermez."
      },
      {
        "k": "Verrouillage avec Windows Hello",
        "v": "Désactivé par défaut. StarkLLM demande Windows Hello au démarrage et après une absence. D’ici là, vos conversations restent cachées et votre téléphone ne peut pas utiliser StarkLLM. Le verrouillage cache StarkLLM ; il ne chiffre rien."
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
      }
    ]
  }
};
