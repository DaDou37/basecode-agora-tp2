import { Outlet } from 'react-router';
import { PiedDePage } from '../composants/PiedDePage';
import './Racine.css';

// Gabarit commun : en-tête, la page courante dans <Outlet />, pied de page
export function Racine() {
  return (
    <>
      <main className="page">
        <Outlet />
      </main>
      <PiedDePage />
    </>
  );
}
