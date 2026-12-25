export type Categorie = 'atelier' | 'conference' | 'competition' | 'sortie';

export interface Evenement {
  id: number;
  titre: string;
  description: string;
  categorie: Categorie;
  club: string;
  date: Date; // date et heure de début
  lieu: string;
  capacite: number; // nombre total de places
  placesReservees: number;
  gratuit: boolean;
}

// Ce que fournit le formulaire de création : le service complète le reste
export type NouvelEvenement = Omit<Evenement, 'id' | 'placesReservees'>;

// Listes déroulantes (filtre et formulaire de création)
export const CATEGORIES: { valeur: Categorie; libelle: string }[] = [
  { valeur: 'atelier', libelle: 'Atelier' },
  { valeur: 'conference', libelle: 'Conférence' },
  { valeur: 'competition', libelle: 'Compétition' },
  { valeur: 'sortie', libelle: 'Sortie' },
];

export function placesRestantes(e: Evenement): number {
  return e.capacite - e.placesReservees;
}

export function estTermine(e: Evenement): boolean {
  return e.date.getTime() < Date.now();
}
