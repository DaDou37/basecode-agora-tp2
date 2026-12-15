import './PiedDePage.css';

export function PiedDePage() {
  return (
    <footer className="pied-de-page">
      <div className="pied-de-page__contenu">
        <div className="pied-de-page__infos">
          <span>Agora - Les salles municipales de Montvert</span>

          <div className="pied-de-page__coordonnees">
            <p>Ville de Montvert - Service Vie associative</p>
            <p>02 43 00 00 00</p>
          </div>
        </div>

        <nav aria-label="Liens de bas de page">
          <a href="/accessibilite">Accessibilité</a>
          <a href="/mentions-legales">Mentions légales</a>
        </nav>
      </div>
    </footer>
  );
}
