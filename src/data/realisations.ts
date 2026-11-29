import type { ImageMetadata } from 'astro';
import apres from '../assets/realisations/fenetre-chene-dore-saint-maur-apres.jpg';
import avant from '../assets/realisations/fenetre-bois-saint-maur-avant.jpg';
import interieur from '../assets/realisations/fenetre-chene-dore-saint-maur-interieur.jpg';
import escalier from '../assets/realisations/escalier-acier-caillebotis-ivry-sur-seine.jpg';
import rampe from '../assets/realisations/rampe-acces-acier-ivry-sur-seine.jpg';
import passerelle from '../assets/realisations/passerelle-acier-galvanise-ivry-sur-seine.jpg';

export type Realisation = {
  metier: 'menuiserie' | 'metallerie' | 'vitrerie';
  pays: 'fr' | 'be';
  titre: string;
  lieu: string;
  texte: string;
  photos: { src: ImageMetadata; alt: string; legende: string }[];
};

/** Chantiers réels réalisés par des artisans partenaires. Ne jamais ajouter de chantier fictif. */
export const REALISATIONS: Realisation[] = [
  {
    metier: 'menuiserie', pays: 'fr',
    titre: 'Remplacement d’une fenêtre bois par une fenêtre aspect chêne doré',
    lieu: 'Saint-Maur',
    texte: 'L’ancienne fenêtre en bois peint, usée par le temps, a été remplacée par une fenêtre neuve à deux vantaux, teinte chêne doré, avec petits bois à trois carreaux pour garder le caractère de la maison. La pose respecte l’encadrement en pierre d’origine et les volets battants ont été conservés.',
    photos: [
      { src: avant, alt: 'Ancienne fenêtre en bois peint blanc avant remplacement, maison à Saint-Maur', legende: 'Avant' },
      { src: apres, alt: 'Fenêtre neuve deux vantaux teinte chêne doré à petits bois posée à Saint-Maur', legende: 'Après, vue extérieure' },
      { src: interieur, alt: 'Fenêtre chêne doré vue de l’intérieur après pose, tablette en pierre', legende: 'Après, vue intérieure' },
    ],
  },
  {
    metier: 'metallerie', pays: 'fr',
    titre: 'Rampe d’accès, passerelle et escalier en acier pour un immeuble',
    lieu: 'Ivry-sur-Seine',
    texte: 'Création d’un ensemble métallique pour l’accès à un immeuble : longue rampe et passerelle en caillebotis galvanisé, escalier à marches en caillebotis avec main courante centrale, et garde-corps en acier laqué gris anthracite avec remplissage en tôle perforée.',
    photos: [
      { src: escalier, alt: 'Escalier extérieur en acier avec marches en caillebotis galvanisé et main courante, Ivry-sur-Seine', legende: 'Escalier en caillebotis' },
      { src: rampe, alt: 'Rampe d’accès en acier galvanisé avec garde-corps anthracite le long d’un immeuble à Ivry-sur-Seine', legende: 'Rampe d’accès' },
      { src: passerelle, alt: 'Passerelle en caillebotis galvanisé menant à l’entrée d’un immeuble, Ivry-sur-Seine', legende: 'Passerelle d’entrée' },
    ],
  },
];

export const realisationsDe = (metier: string, pays: string) => REALISATIONS.filter((r) => r.metier === metier && r.pays === pays);
