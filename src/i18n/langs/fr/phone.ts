// Page Téléphone (2026). Les parties « Comment il se connecte » et les niveaux viennent de src/i18n/release250.ts (product.phone).
export default {
  meta: {
    title: 'Téléphone : StarkLLM pour Android | StarkLLM',
    description: 'L’application StarkLLM pour Android interroge votre ordinateur sur vos documents, envoie des photos de courriers et affiche vos échéances. À la maison en direct, hors de chez vous seulement si vous l’autorisez, chiffré du téléphone jusqu’à votre ordinateur.',
  },
  hero: {
    eyebrow: 'Android · aperçu',
    h1: 'Votre téléphone demande. Votre ordinateur répond.',
    lede: 'L’application StarkLLM pour Android travaille avec votre ordinateur. Les documents, l’index et le modèle d’IA restent sur l’ordinateur ; le téléphone pose les questions, envoie des photos de courriers et affiche vos échéances.',
  },
  does: {
    h2: 'Ce que fait le téléphone',
    items: [
      { icon: 'chat', title: 'Interroger vos documents', text: 'Les espaces de travail et les conversations de votre ordinateur, des réponses qui s’affichent au fur et à mesure de leur écriture, avec les documents utilisés en dessous, et l’avertissement pour les citations qui ne figurent pas dans vos documents.' },
      { icon: 'camera', title: 'Envoyer des courriers', text: 'Photographiez un courrier ou partagez un PDF depuis une autre application. Votre ordinateur le lit, y compris le texte des photos. Les photos sont supprimées du téléphone après l’envoi.' },
      { icon: 'calendar', title: 'Échéances', text: 'En retard, aujourd’hui, cette semaine, plus tard. « Fait » marque une échéance sur l’ordinateur ; un widget sur l’écran d’accueil affiche les trois prochaines.' },
      { icon: 'mic', title: 'Dictée', text: 'Maintenez le bouton micro et parlez. C’est le modèle vocal de votre ordinateur qui écrit le texte, pas un service en ligne.' },
      { icon: 'pc', title: 'Ce PC', text: 'Connexion, version, modèle d’IA, sauvegarde et protection en un coup d’œil. Avec l’autorisation la plus haute (3/3) : lancer une sauvegarde ou passer StarkLLM au niveau « Hors ligne », avec confirmation par votre empreinte digitale.' },
      { icon: 'lock', title: 'Verrouillage de l’app', text: 'Empreinte digitale à l’ouverture de l’application. Tant qu’il est activé : pas de captures d’écran ni d’aperçu dans les applications récentes.' },
    ],
  },
  pair: {
    h2: 'Associé en trois étapes, à la maison',
    steps: [
      { t: 'Activer la liaison', v: 'Sur l’ordinateur, ouvrez Paramètres › Téléphone et activez la liaison avec le téléphone. Elle est désactivée par défaut.' },
      { t: 'Afficher le code QR', v: 'Le code est valable 5 minutes et ne sert qu’une fois.' },
      { t: 'Le scanner avec l’application', v: 'Le téléphone mémorise le certificat de l’ordinateur et ne parle ensuite qu’à cet ordinateur.' },
    ],
    note: 'Un même téléphone peut être associé à plusieurs ordinateurs, et Paramètres › Téléphone sur l’ordinateur liste chaque téléphone avec « Retirer ».',
  },
  connects: { h2: 'Comment il se connecte', levelsH: 'Pour chaque téléphone, vous choisissez ce qu’il peut faire' },
  relay: {
    h2: 'Ce que voit le relais, et ce qu’il ne voit pas',
    lede: 'Hors de chez vous, le téléphone et votre ordinateur se retrouvent sur le relais StarkLLM. Une connexion directe est d’abord essayée, et le relais sert de solution de repli. Dans les deux cas, le chiffrement va du téléphone jusqu’à votre ordinateur : le relais ne fait que transmettre des octets.',
    cols: ['Le relais voit', 'Le relais ne voit jamais', 'Le relais conserve'],
    sees: ['À quel ordinateur une connexion est destinée (un identifiant aléatoire)', 'Quand une connexion est établie', 'Quelle quantité de données passe', 'Les adresses IP du téléphone et de l’ordinateur (utilisées uniquement contre les abus, non enregistrées)'],
    never: ['Vos questions et vos réponses', 'Vos documents et vos photos', 'Le jeton d’appareil ou votre compte'],
    keeps: ['Un identifiant aléatoire par ordinateur', 'L’empreinte (hash) du secret de l’ordinateur', 'Aucun contenu et aucun journal de contenu'],
  },
  limits: {
    h2: 'Bon à savoir',
    items: [
      'L’application est un aperçu. L’application pour iPhone arrive bientôt.',
      'Hors de chez vous, cela ne fonctionne que si l’ordinateur est allumé, que StarkLLM tourne et que l’interrupteur de confidentialité est sur « Connecté ».',
      'Hors de chez vous, une connexion directe chiffrée est d’abord essayée, et le relais sert de solution de repli. Une connexion directe dépend des réseaux et n’est pas toujours possible.',
      'Une question posée depuis le téléphone reçoit sa réponse sur votre ordinateur, sans recherche web ni modèles cloud, hors de chez vous également.',
      'Android 10 ou plus récent. L’application n’a ni outil d’analyse ni service de rapport de plantage, et n’utilise pas les services de Google en arrière-plan (Google Play Services).',
    ],
  },
  play: { h2: 'Obtenir l’application Android', text: 'L’application Android est sur Google Play en phase de test. Envoyez votre adresse e-mail à info@starkllm.com pour recevoir le lien.' },
  shots: { pc: '12-settings-phone', phone: 'phone-01-chat' },
};
