import { requete } from './http';
import type { EquipementLibelle } from '../types/agora';

export function chargerEquipements(signal?: AbortSignal): Promise<EquipementLibelle[]> {
  return requete<EquipementLibelle[]>('/equipements', { signal });
}
