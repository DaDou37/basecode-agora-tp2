import type { Equipement } from '../types/agora';

// Libellés affichés pour chaque équipement renvoyé par l'API
const LIBELLES: Record<Equipement, string> = {
  SCENE: 'Scène',
  CUISINE: 'Cuisine',
  VIDEOPROJECTEUR: 'Vidéoprojecteur',
  SONORISATION: 'Sonorisation',
  PMR: 'Accès PMR',
  PARKING: 'Parking',
  WIFI: 'Wi-Fi',
  TERRASSE: 'Terrasse',
  JARDIN: 'Jardin',
};

export function libelleEquipement(equipement: Equipement): string {
  return LIBELLES[equipement];
}
