// Types métier d'Agora : à compléter depuis le Swagger (http://localhost:8080/docs, API Agora)
// ou depuis le contrat OpenAPI (http://localhost:8080/openapi/agora.json).
// À écrire : Salle, Page<T>, Quartier, Equipement, Utilisateur, Reservation, Statut, Creneau,
// TableauDeBord… Règle du cours : `type` partout, unions de littéraux plutôt que `enum`.

export type Quartier = 'Centre-ville' | 'Les Tilleuls' | 'Bellevue' | 'Port-Neuf' | 'Saint-Martin';

export type Salle = {
  id: number;
  nom: string;
  quartier: Quartier;
  capacite: number;
  equipements: Equipement[];
  tarifHoraire: number;
  surface: number;
  description: string;
};

export type Equipement =
  | 'SCENE'
  | 'CUISINE'
  | 'VIDEOPROJECTEUR'
  | 'SONORISATION'
  | 'PMR'
  | 'PARKING'
  | 'WIFI'
  | 'TERRASSE'
  | 'JARDIN';

export type Statut = 'EN_ATTENTE' | 'VALIDEE' | 'REFUSEE' | 'ANNULEE';

export type Reservation = {
  id: number;
  salleId: number;
  salleNom: string;
  associationId: number;
  associationNom: string;
  date: string;
  heureDebut: string; // ISO 8601
  heureFin: string; // ISO 8601
  participants: number;
  objet: string;

  besoin: string | null;
  statut: Statut;
  motifRefus: string | null;
  creeLe: string; // ISO 8601
  traiteLe: string;
  montant: number;
};
export type QuartierLibelle = {
  id: number;
  nom: string;
};

export type EquipementLibelle = {
  code: Equipement;
  libelle: string;
};

export type Creneau = {
  date: string; // ISO 8601
  heureDebut: string; // ISO 8601
  heureFin: string; // ISO 8601
  statut: Statut;
};

export type Page<T> = {
  contenu: T[];
  page: number;
  taille: number;
  total: number;
  totalPages: number;
};
// Corps de POST /auth/login et sa réponse
export type Identifiants = {
  email: string;
  motDePasse: string;
};

export type Connexion = {
  token: string;
  utilisateur: Utilisateur;
};

// Corps de POST /auth/inscription
export type DemandeInscription = {
  nom: string;
  email: string;
  motDePasse: string;
  dateNaissance: string;
  telephone?: string;
};

export type Role = 'ASSOCIATION' | 'AGENT';

export type Utilisateur = {
  id: number;
  nom: string;
  email: string;
  role: Role;
  commune?: string;
};

// Les deux types ci-dessous sont utilisés par src/api/http.ts (erreurs au format RFC 9457).
export type ErreurChamp = {
  champ: string;
  message: string;
};

export type ProblemDetails = {
  type: string;
  title: string;
  status: number;
  detail: string;
  instance?: string;
  /** Présent sur les 400 de validation : une entrée par champ invalide */
  errors?: ErreurChamp[];
};

export type TableauDeBord = {
  enAttente: number;
  valideeCeMois: number;
  delaiMoyenHeures: number;
  tauxOccupationParSalle: Record<number, number>; // salleId -> taux d'occupation en %
};

export type FiltreSalles = {
  q?: string;
  quartier?: Quartier;
  equipements?: Equipement[];
  capaciteMin?: number;
  disponibilite?: boolean;
  tri?: 'capacite' | 'tarif' | 'surface' | 'equipement';
};
