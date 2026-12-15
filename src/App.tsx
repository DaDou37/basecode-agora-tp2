import { Route, Routes } from 'react-router';
import { Racine } from './pages/Racine';
import { Accueil } from './pages/Accueil';
import { useState } from 'react';
import type { FiltreSalles } from './types/agora';
import { Recherche } from './composants/Recherche';

// Les routes de l'application : les pages personnelles sont enveloppées dans RouteProtegee
export function App() {
  const [filtres, setFiltres] = useState<FiltreSalles>({});

  return (
    <>
      <Recherche valeur={filtres} onChange={setFiltres} />

      <Routes>
        <Route element={<Racine />}>
          <Route index element={<Accueil />} />
        </Route>
      </Routes>
    </>
  );
}
