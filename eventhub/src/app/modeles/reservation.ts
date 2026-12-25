// Nombre maximum de places par réservation
export const MAX_PLACES = 4;

export interface Reservation {
  id: number;
  evenementId: number;
  email: string; // utilisateur connecté
  nbPlaces: number; // 1 à MAX_PLACES
  telephone: string;
  dateReservation: Date;
}
