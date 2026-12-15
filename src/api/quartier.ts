import { requete } from './http';
import type { QuartierLibelle } from '../types/agora';

export function chargerQuartiers(signal?: AbortSignal): Promise<QuartierLibelle[]> {
  return requete<QuartierLibelle[]>('/quartiers', { signal });
}
