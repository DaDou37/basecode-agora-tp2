import { useState } from 'react';
import { NavLink } from 'react-router';
import './EnTete.css';

// fonction pour appeler les SVG dans le header
function Icone({ nom }: { nom: 'menu' | 'x' | 'user' | 'landmark' }) {
  return (
    <span
      aria-hidden="true"
      className="icone"
      style={{ maskImage: `url(/${nom}.svg)`, WebkitMaskImage: `url(/${nom}.svg)` }}
    />
  );
}

// NavLink ajoute la classe « active » au lien de la page
function classeLien({ isActive }: { isActive: boolean }) {
  return `en-tete__lien ${isActive ? 'en-tete__lien--actif' : ''}`;
}

// En-tête commun : burger + logo + compte sur mobile, logo + liens + bouton Connexion sur desktop
export function EnTete() {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const fermerMenu = () => setMenuOuvert(false);

  return (
    <header className="en-tete">
      <div className="en-tete__contenu">
        <button
          type="button"
          className="en-tete__icone en-tete__burger"
          aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOuvert}
          aria-controls="menu-principal"
          onClick={() => setMenuOuvert((ouvert) => !ouvert)}
        >
          <Icone nom={menuOuvert ? 'x' : 'menu'} />
        </button>

        <NavLink className="en-tete__logo" to="/" onClick={fermerMenu}>
          <Icone nom="landmark" />
          Agora
        </NavLink>

        <nav
          id="menu-principal"
          className={`en-tete__nav ${menuOuvert ? 'en-tete__nav--ouvert' : ''}`}
          aria-label="Navigation principale"
        >
          <NavLink className={classeLien} to="/" onClick={fermerMenu}>
            {' '}
            {/* /salles (pour plus tard) */}
            Les salles
          </NavLink>
          <NavLink className={classeLien} to="/" onClick={fermerMenu}>
            {' '}
            {/* /mes-demandes (pour plus tard) */}
            Mes demandes
          </NavLink>
        </nav>

        <NavLink
          className="en-tete__icone en-tete__compte"
          to="/" // /connexion (pour plus tard)
          aria-label="Connexion"
          onClick={fermerMenu}
        >
          <Icone nom="user" />
        </NavLink>

        <NavLink className="en-tete__connexion" to="/">
          {' '}
          {/* /connexion (pour plus tard) */}
          Connexion
        </NavLink>
      </div>
    </header>
  );
}
