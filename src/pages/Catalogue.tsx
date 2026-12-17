import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Recherche } from '../composants/Recherche';
import type { FiltreSalles } from '../types/agora';
import './Catalogue.css';

export function Catalogue() {
  const [filtres, setFiltres] = useState<FiltreSalles>({});
  const { isPending, isError, error } = useQuery({
    queryKey: ['salles', filtres],

  });

  return (
    <>
      <h1 id="titre-catalogue">Trouver une salle</h1>

      <section aria-labelledby="titre-recherche">
        <Recherche valeur={filtres} onChange={setFiltres} />
      </section>

      {isPending && (
        <p className="message message--info" role="status">
          Chargement du catalogue…
        </p>
      )}

      {isError && (
        <p className="message message--erreur" role="alert">
          Le catalogue n’a pas pu être chargé : {error.message}
        </p>
      )}

      
    </>
  );
}
