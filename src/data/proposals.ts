// The Nuit Torréfiée design system, as the /design-system/ page shows it.
// Hex values mirror src/styles/tokens.css (the swatches themselves are drawn from the tokens).
import type { Theme } from '../scripts/inline';

export const themeNames: Record<Theme, string> = { light: 'Clair', dark: 'Sombre' };

/** A colour of the palette; token is the CSS variable that draws its swatch. */
export interface Swatch { name: string; hex: string; token: string; role: string; }

export const nuit = {
  name: 'Nuit Torréfiée',
  mood: 'Premium · contrasté · gamer',
  pitch: 'Des lueurs caramel et violettes, des panneaux en verre dépoli et un léger grain. Les captures des jeux ressortent sur le fond sombre. En clair, le fond devient crème et les lueurs passent en reflets chauds.',
  display: 'Unbounded, 700',
  body: 'Inter, 400 et 600',
  modes: {
    dark: {
      mood: 'La salle de jeu, lumières tamisées',
      palette: [
        { name: 'Torréfié', hex: '#0E0A09', token: 'bg', role: 'Fond' },
        { name: 'Lait', hex: '#FBEFE3', token: 'ink', role: 'Texte' },
        { name: 'Braise', hex: '#FF6A3D', token: 'primary', role: 'Action (dégradé caramel → braise)' },
        { name: 'Caramel', hex: '#FFB547', token: 'hl-1', role: 'Lueurs, mots en couleur' },
        { name: 'Lavande', hex: '#A594FF', token: 'accent', role: 'Lueur secondaire' },
      ],
    },
    light: {
      mood: 'Le même éclat, en plein jour',
      palette: [
        { name: 'Crème', hex: '#FBF5EE', token: 'bg', role: 'Fond' },
        { name: 'Torréfié', hex: '#1A1210', token: 'ink', role: 'Texte' },
        { name: 'Braise', hex: '#FF6A3D', token: 'primary', role: 'Action (même dégradé)' },
        { name: 'Caramel brûlé', hex: '#D9600F', token: 'hl-1', role: 'Mots en couleur' },
        { name: 'Lavande', hex: '#A594FF', token: 'accent', role: 'Reflets' },
      ],
    },
  } satisfies Record<Theme, { mood: string; palette: Swatch[] }>,
  traits: ['Dégradés et lueurs autour des éléments actifs', 'Bordures fines translucides', 'Titres larges et géométriques', 'Grain discret sur le héros'],
  forWhom: 'Le plus « jeu vidéo », qui valorise les captures. Son mode clair reste accueillant pour un public senior.',
};
