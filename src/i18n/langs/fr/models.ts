// /models "Which AI model is right for me?" (fr). English source and the type: src/i18n/models.ts.
import type { ModelsText } from '../../models';

const t: ModelsText = {
  nav: 'Quel modèle\u202f?',
  title: 'Quel modèle d’IA me convient\u202f? | StarkLLM',
  description: 'Quel modèle d’IA convient à vos lettres, à vos longs documents, à vos photos de lettres ou à un petit PC\u202f: les modèles de StarkLLM comparés, avec la taille du téléchargement et ce dont votre PC a besoin.',
  eyebrow: 'Modèles',
  h1: 'Quel modèle d’IA me convient\u202f?',
  lede: 'Au premier démarrage, StarkLLM examine votre PC et choisit un modèle qui lui convient. Vous pouvez en changer à tout moment. Cette page montre quel modèle convient à quel usage. Chaque modèle fonctionne sur votre propre PC.',
  tableH: 'Selon ce que vous voulez faire',
  cols: ['Si vous voulez …', 'Modèle', 'Téléchargement', 'Votre PC a besoin de'],
  rows: {
    letters: { want: 'Des lettres, des factures et des délais sur un portable ordinaire', needs: '8 Go de mémoire. Pas besoin de carte graphique.', note: 'StarkLLM le choisit sur la plupart des portables. Bien pour les montants, les dates et les réponses courtes.' },
    long: { want: 'De longs documents et des contrats, des réponses plus soignées', needs: 'Une carte graphique avec 11 Go de mémoire vidéo, ou un Mac avec 16 Go de mémoire.', note: 'StarkLLM le choisit sur des PC comme ceux-là. Ses réponses sont plus soignées que celles du petit modèle.' },
    best: { want: 'Les réponses les plus soignées, les tâches web et le terminal', needs: 'Une carte graphique avec 20 Go de mémoire vidéo, ou un Mac avec 32 Go de mémoire.', note: 'StarkLLM le choisit sur des PC comme ceux-là. Les tâches web et le terminal fonctionnent mieux avec un modèle de cette taille ou plus grand.' },
    photos: { want: 'Des photos et des scans de lettres', needs: 'Petit\u202f: 8 Go de mémoire. Moyen\u202f: 11 Go de mémoire vidéo. Grand\u202f: 20 Go de mémoire vidéo.', note: 'Un modèle d’images lit la photo, puis le modèle de discussion répond. StarkLLM le télécharge la première fois que vous ajoutez une photo ou un scan.' },
    small: { want: 'Un PC ancien ou petit', needs: 'Au moins 4 Go de mémoire, 8 Go c’est mieux.', note: 'Le modèle le plus petit et le plus rapide. Il se trompe plus souvent avec les documents\u202f: vérifiez ses réponses.' },
  },
  changeH: 'Comment changer de modèle',
  change: 'Choisissez le modèle dans le sélecteur de modèle (Modèle d’IA, en bas à gauche de la barre latérale). Le hub de modèles liste les modèles et indique s’ils conviennent à votre PC. Un nouveau modèle répond dès votre question suivante\u202f; vos discussions sont conservées.',
  knowH: 'Bon à savoir',
  know: [
    'Un modèle plus grand répond plus soigneusement, mais il est plus lent et a besoin de plus de mémoire.',
    'La première réponse après un démarrage prend plus de temps\u202f: le modèle est d’abord chargé.',
    'Chaque modèle ici peut se tromper. Vérifiez une date ou un montant important dans la lettre.',
    'Les modèles fonctionnent sur votre PC avec Ollama. Après le téléchargement, ils fonctionnent sans internet.',
  ],
  modH: 'Modèles sans leur formation à la sécurité («\u202funcensored\u202f»)',
  mod: [
    'Certaines personnes partagent des copies de modèles ouverts dont la formation à la sécurité a été retirée ou affaiblie. On les appelle souvent «\u202funcensored\u202f» ou «\u202fabliterated\u202f».',
    'StarkLLM ne propose pas, ne liste pas et ne recommande pas de tels modèles, et n’en choisit jamais un de lui-même. Si vous en installez un par son nom, il fonctionne comme tout autre modèle hors de notre liste.',
    'Gardez à l’esprit\u202f: un tel modèle refuse moins, il peut donc plus facilement donner des réponses nuisibles ou fausses. Nous ne l’avons pas vérifié, et il vient de personnes que nous ne connaissons pas. N’installez des modèles que depuis des sources de confiance.',
  ],
  source: 'Tailles et besoins comme dans le hub de modèles de StarkLLM 2.9.',
};
export default t;
