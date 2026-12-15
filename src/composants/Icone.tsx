import './Icone.css';

type Props = {
  nom: 'menu' | 'x' | 'user' | 'landmark' | 'map-pin' | 'users' | 'calendar' | 'clock';
};

// Appelle un SVG de /public : l'icône prend la couleur du texte (currentColor) grâce à un masque CSS.
export function Icone({ nom }: Props) {
  return (
    <span
      aria-hidden="true"
      className="icone"
      style={{ maskImage: `url(/${nom}.svg)`, WebkitMaskImage: `url(/${nom}.svg)` }}
    />
  );
}
