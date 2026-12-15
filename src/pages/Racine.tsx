import { Outlet } from 'react-router';
import { PiedDePage } from '../composants/PiedDePage';
import './Racine.css';
import { EnTete } from '../composants/EnTete';

// Gabarit commun : en-tête, la page courante dans <Outlet />, pied de page
export function Racine() {
  return (
    <>
      <EnTete />
      <main className="page">
        <Outlet />
      </main>
      <PiedDePage />
    </>
  );
}
