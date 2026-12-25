import { Evenement } from '../modeles/evenement';

// Attention : dans new Date(), les mois commencent à 0 (0 = janvier)
export const EVENEMENTS: Evenement[] = [
  {
    id: 1,
    titre: 'Initiation à Arduino',
    description:
      'Prise en main de la carte Arduino : montage d’un premier circuit, lecture d’un capteur et pilotage d’un moteur. Le matériel est fourni.',
    categorie: 'atelier',
    club: 'Club Robotique',
    date: new Date(2027, 1, 6, 9, 0),
    lieu: 'Laboratoire électronique',
    capacite: 20,
    placesReservees: 8,
    gratuit: true,
  },
  {
    id: 2,
    titre: 'Créer sa startup pendant ses études',
    description:
      'Trois jeunes fondateurs racontent leur parcours, de la première idée au premier client, puis répondent aux questions de la salle.',
    categorie: 'conference',
    club: 'Club Entrepreneuriat',
    date: new Date(2027, 1, 10, 14, 0),
    lieu: 'Amphithéâtre A',
    capacite: 120,
    placesReservees: 75,
    gratuit: true,
  },
  {
    id: 3,
    titre: 'Hackathon : 24 h pour coder',
    description:
      'Par équipes, vous avez 24 heures pour concevoir et présenter une application web sur un thème dévoilé au dernier moment.',
    categorie: 'competition',
    club: 'Club Informatique',
    date: new Date(2027, 2, 13, 9, 0),
    lieu: 'Salles informatiques, bloc B',
    capacite: 40,
    placesReservees: 40, // complet
    gratuit: true,
  },
  {
    id: 4,
    titre: 'Randonnée à Zaghouan',
    description:
      'Une journée de marche jusqu’au temple des Eaux, avec pause déjeuner. Prévoir de bonnes chaussures et de l’eau. Transport compris.',
    categorie: 'sortie',
    club: 'Club Sport',
    date: new Date(2027, 2, 21, 7, 30),
    lieu: 'Zaghouan (départ devant l’institut)',
    capacite: 30,
    placesReservees: 29, // une seule place restante
    gratuit: false,
  },
  {
    id: 5,
    titre: 'Journée d’accueil des clubs',
    description:
      'Présentation de tous les clubs de l’établissement, démonstrations et inscriptions pour l’année universitaire.',
    categorie: 'conference',
    club: 'Club Informatique',
    date: new Date(2026, 9, 14, 10, 0), // déjà passé
    lieu: 'Cour centrale',
    capacite: 200,
    placesReservees: 143,
    gratuit: true,
  },
  {
    id: 6,
    titre: 'Tournoi de football à 5',
    description:
      'Seize équipes, des matchs de vingt minutes et une finale en fin de journée. Inscription individuelle ou en équipe.',
    categorie: 'competition',
    club: 'Club Sport',
    date: new Date(2027, 3, 3, 13, 0),
    lieu: 'Terrain de sport',
    capacite: 80,
    placesReservees: 52,
    gratuit: false,
  },
  {
    id: 7,
    titre: 'Git et GitHub pour débuter',
    description:
      'Commits, branches, conflits et pull requests : deux heures de pratique pour travailler proprement à plusieurs sur un projet.',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: new Date(2027, 1, 17, 14, 0),
    lieu: 'Salle B12',
    capacite: 25,
    placesReservees: 22,
    gratuit: true,
  },
  {
    id: 8,
    titre: 'Visite d’une usine connectée',
    description:
      'Découverte d’une ligne de production automatisée et échange avec les ingénieurs qui la programment et l’entretiennent.',
    categorie: 'sortie',
    club: 'Club Robotique',
    date: new Date(2027, 3, 14, 8, 30),
    lieu: 'Zone industrielle de Radès',
    capacite: 35,
    placesReservees: 12,
    gratuit: false,
  },
];
