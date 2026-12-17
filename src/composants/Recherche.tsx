import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import type { Equipement, FiltreSalles, Quartier } from '../types/agora';
import { chargerEquipements } from '../api/equipements';
import { chargerQuartiers } from '../api/quartier';
import './Recherche.css';

type Props = {
  valeur: FiltreSalles;
  onChange: (valeur: FiltreSalles) => void;
};

type EquipementDisponible = {
  code: Equipement;
  libelle: string;
};

type QuartierDisponible = {
  id: number;
  nom: string;
};

// Nombre d'équipements visibles avant dépliage
const NB_VISIBLES = 3;

export function Recherche({ valeur, onChange }: Props) {
  // État d'affichage de la liste des équipements
  const [deplie, setDeplie] = useState(false);

  // Liste des équipements récupérés depuis l'API
  const [equipements, setEquipements] = useState<EquipementDisponible[]>([]);

  // Liste des quartiers récupérés depuis l'API
  const [quartiers, setQuartiers] = useState<QuartierDisponible[]>([]);

  // Équipements cochés
  const equipementsCoches = valeur.equipements ?? [];

  // Chargement des équipements au montage du composant
  useEffect(() => {
    const controleur = new AbortController();

    chargerEquipements(controleur.signal)
      .then(setEquipements)
      .catch((erreur) => {
        if (erreur instanceof DOMException && erreur.name === 'AbortError') return;
        console.error(erreur);
      });

    // Annulation de la requête si le composant est démonté
    return () => controleur.abort();
  }, []);

  // Chargement des quartiers au montage du composant
  useEffect(() => {
    const controleur = new AbortController();

    chargerQuartiers(controleur.signal)
      .then(setQuartiers)
      .catch((erreur) => {
        if (erreur instanceof DOMException && erreur.name === 'AbortError') return;
        console.error(erreur);
      });

    // Annulation de la requête si le composant est démonté
    return () => controleur.abort();
  }, []);

  // Recherche textuelle
  function surRecherche(evenement: ChangeEvent<HTMLInputElement>) {
    onChange({ ...valeur, q: evenement.target.value || undefined });
  }

  // Filtrage par quartier
  function surQuartier(evenement: ChangeEvent<HTMLSelectElement>) {
    const choix = evenement.target.value as Quartier | '';
    onChange({ ...valeur, quartier: choix || undefined });
  }

  // Filtrage par capacité minimale
  function surCapacite(evenement: ChangeEvent<HTMLInputElement>) {
    const saisie = evenement.target.value;

    onChange({
      ...valeur,
      capaciteMin: saisie === '' ? undefined : Number(saisie),
    });
  }

  // Ajout ou retrait d'un équipement
  function surEquipement(equipement: Equipement) {
    const nouvelleListe = equipementsCoches.includes(equipement)
      ? equipementsCoches.filter((coche) => coche !== equipement)
      : [...equipementsCoches, equipement];

    onChange({
      ...valeur,
      equipements: nouvelleListe.length > 0 ? nouvelleListe : undefined,
    });
  }

  // Empêche le rechargement de la page
  function surSoumission(evenement: FormEvent<HTMLFormElement>) {
    evenement.preventDefault();
  }

  return (
    <form className="filtres" role="search" onSubmit={surSoumission}>
      <p className="filtres__titre">
        <img src="/filter.svg" alt="" width="14" height="14" aria-hidden="true" />
        FILTRES
      </p>

      {/* Recherche textuelle */}
      <div className="filtres__recherche">
        <img src="/search.svg" alt="" width="18" height="18" aria-hidden="true" />

        <input
          className="filtres__saisie-recherche"
          type="search"
          placeholder="Rechercher une salle"
          aria-label="Rechercher une salle"
          value={valeur.q ?? ''}
          onChange={surRecherche}
        />
      </div>

      <div className="filtres__ligne">
        {/* Filtre par quartier */}
        <div className="champ">
          <label className="champ__libelle" htmlFor="quartier">
            Quartier
          </label>

          <select
            className="champ__saisie"
            id="quartier"
            value={valeur.quartier ?? ''}
            onChange={surQuartier}
          >
            <option value="">Tous les quartiers</option>

            {quartiers.map((quartier) => (
              <option key={quartier.id} value={quartier.nom}>
                {quartier.nom}
              </option>
            ))}
          </select>
        </div>

        {/* Filtre par capacité */}
        <div className="champ">
          <label className="champ__libelle" htmlFor="capacite">
            Capacité minimale
          </label>

          <input
            className="champ__saisie"
            id="capacite"
            type="number"
            min="1"
            placeholder="Ex. 50"
            value={valeur.capaciteMin ?? ''}
            onChange={surCapacite}
          />
        </div>

        {/* Filtre par équipements */}
        <fieldset className={`champ equipements ${deplie ? 'equipements--deplie' : ''}`}>
          <legend className="champ__libelle">Équipements</legend>

          <div className="equipements__liste">
            {equipements.map((equipement, index) => (
              <label
                key={equipement.code}
                className={
                  index < NB_VISIBLES
                    ? 'equipements__case'
                    : 'equipements__case equipements__case--extra'
                }
              >
                <input
                  type="checkbox"
                  checked={equipementsCoches.includes(equipement.code)}
                  onChange={() => surEquipement(equipement.code)}
                />

                {equipement.libelle}
              </label>
            ))}

            {/* Bouton afficher plus / moins */}
            {equipements.length > NB_VISIBLES && (
              <button
                type="button"
                className="equipements__plus"
                aria-expanded={deplie}
                onClick={() => setDeplie(!deplie)}
              >
                {deplie ? 'Afficher moins' : `+${equipements.length - NB_VISIBLES}`}
              </button>
            )}
          </div>
        </fieldset>
      </div>
    </form>
  );
}
