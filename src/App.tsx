import { Route, Routes } from 'react-router';
import { Racine } from './pages/Racine';
import { Catalogue } from './pages/Catalogue';

// Les routes de l'application : les pages personnelles sont enveloppées dans RouteProtegee
export function App() {
  return (
    <Routes>
      <Route element={<Racine />}>
        <Route index element={<Catalogue />} />
      </Route>
    </Routes>
  );
}
