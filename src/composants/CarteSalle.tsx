import { Link } from 'react-router';
import type { Salle } from '../types/agora';
import { libelleEquipement } from '../data/equipements';
import { Icone } from './Icone';
import './CarteSalle.css';

type Props = {
  salle: Salle;
  /** Photo de la salle (optionnelle) : sans photo, on affiche le bandeau bleu avec l'icône */
  image?: string;
};

const formatEuro = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

// Une carte du catalogue : visuel, nom, quartier, capacité, équipements, tarif et bouton
export function CarteSalle({ salle, image }: Props) {
  return (
    <article className="carte-salle">
      {/* Zone visuelle : photo si elle existe, sinon bandeau bleu avec l'icône landmark */}
      <div className="carte-salle__visuel">
        {image ? (
          <img className="carte-salle__image" src={image} alt="" />
        ) : (
          <span className="carte-salle__placeholder">
            <Icone nom="landmark" />
          </span>
        )}
      </div>

      <div className="carte-salle__contenu">
        <h3 className="carte-salle__titre">
          {/* to=`/salles/${salle.id}` (pour plus tard) */}
          <Link to="/">{salle.nom}</Link>
        </h3>

        <ul className="carte-salle__infos">
          <li className="carte-salle__info">
            <Icone nom="map-pin" />
            {salle.quartier}
          </li>
          <li className="carte-salle__info">
            <Icone nom="users" />
            {salle.capacite} personnes
          </li>
        </ul>

        <ul className="carte-salle__equipements" aria-label="Équipements">
          {salle.equipements.map((equipement) => (
            <li key={equipement} className="carte-salle__etiquette">
              {libelleEquipement(equipement)}
            </li>
          ))}
        </ul>

        <p className="carte-salle__tarif">
          Gratuit pour les associations de Montvert
          <br />
          {formatEuro.format(salle.tarifHoraire)}/h hors Montvert
        </p>

        {/* to=`/salles/${salle.id}` (pour plus tard) */}
        <Link className="carte-salle__bouton" to="/">
          Voir la salle
          <span className="visually-hidden"> {salle.nom}</span>
        </Link>
      </div>
    </article>
  );
}
