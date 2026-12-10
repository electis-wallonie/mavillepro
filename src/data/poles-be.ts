// Belgique : les villes principales, seules pages commune belges indexées par Google.
// Chaque ville a un texte écrit à la main et la liste de ses sections (anciennes communes fusionnées).
// Les autres localités belges restent en ligne mais en noindex, avec un lien vers la ville principale la plus proche.

type MS = 'metallerie' | 'menuiserie' | 'vitrerie';
export type PoleBE = {
  slug: string;
  sections: string[];
  ville: string;
  metier: Record<MS, string>;
};

export const POLES_BE: PoleBE[] = [
  {
    slug: 'charleroi-6000',
    sections: ['Charleroi centre (Ville-Haute, Ville-Basse)', 'Couillet', 'Dampremy', 'Gilly', 'Gosselies', 'Goutroux', 'Jumet', 'Lodelinsart', 'Marchienne-au-Pont', 'Marcinelle', 'Monceau-sur-Sambre', 'Montignies-sur-Sambre', 'Mont-sur-Marchienne', 'Ransart', 'Roux'],
    ville: "Depuis la fusion de 1977, Charleroi regroupe quinze anciennes communes, de Gosselies au nord à Marcinelle et Mont-sur-Marchienne au sud. La Ville-Haute et la Ville-Basse comptent surtout des maisons de maître et des immeubles à appartements. Jumet, Gilly, Montignies ou Marchienne alignent les maisons mitoyennes en brique héritées des charbonnages et de la sidérurgie, tandis que Mont-sur-Marchienne, la Villette à Marcinelle ou Gosselies ont davantage de maisons trois et quatre façades.",
    metier: {
      metallerie: "Beaucoup de maisons de rangée carolorégiennes n'ont qu'une cour ou un jardin étroit à l'arrière : on y installe des portes de garage, des pergolas compactes et des garde-corps de terrasse. Les grilles de défense pour les rez-de-chaussée à rue sont aussi très demandées. Dans les quartiers trois et quatre façades, ce sont plutôt les portails coulissants et les clôtures.",
      menuiserie: "Une grande partie des maisons de Charleroi a encore des châssis en bois simple vitrage ou des premiers PVC des années 1980. Leur remplacement par des châssis PVC ou aluminium bien isolés est la demande la plus fréquente, avec les volets et les portes d'entrée. Si vous changez l'aspect de la façade à rue, le service urbanisme de la Ville de Charleroi vous dira si un permis est nécessaire.",
      vitrerie: "Dans les maisons mitoyennes, on remplace souvent le simple vitrage d'anciens châssis en bois encore sains par du double vitrage. Les vitres cassées, le vitrage de sécurité pour les rez-de-chaussée à rue et les vitrines des commerces du centre, de Gosselies ou de Marchienne complètent les demandes.",
    },
  },
  {
    slug: 'la-louviere-7100',
    sections: ['La Louvière', 'Boussoit', 'Haine-Saint-Paul', 'Haine-Saint-Pierre', 'Houdeng-Aimeries', 'Houdeng-Goegnies', 'Maurage', 'Saint-Vaast', 'Strépy-Bracquegnies', 'Trivières'],
    ville: "Cœur de la région du Centre, La Louvière s'est développée autour des charbonnages, de la sidérurgie et de la faïencerie Boch. Ses sections, de Haine-Saint-Pierre à Strépy-Bracquegnies, gardent beaucoup de maisons ouvrières mitoyennes en brique. Les quartiers plus récents et les villages comme Boussoit ou Maurage comptent davantage de maisons trois et quatre façades.",
    metier: {
      metallerie: "À La Louvière, les demandes portent surtout sur les portes de garage, les carports et les pergolas pour les jardins des maisons mitoyennes, et sur les garde-corps de terrasse arrière. Dans les sections plus résidentielles, les portails coulissants motorisés et les clôtures en panneaux rigides reviennent souvent.",
      menuiserie: "Les maisons ouvrières de La Louvière ont souvent des châssis étroits et nombreux en façade : leur remplacement par des châssis PVC ou aluminium isolants est la demande principale, avec les volets roulants et les portes d'entrée.",
      vitrerie: "À La Louvière, on demande surtout le passage au double vitrage dans des châssis existants, le remplacement de vitres cassées et des parois de douche lors de la rénovation des salles de bain des maisons anciennes.",
    },
  },
  {
    slug: 'mons-7000',
    sections: ['Mons centre (intra-muros)', 'Ciply', 'Cuesmes', 'Flénu', 'Ghlin', 'Harmignies', 'Harveng', 'Havré', 'Hyon', 'Jemappes', 'Maisières', 'Mesvin', 'Nimy', 'Nouvelles', 'Obourg', 'Saint-Denis', 'Saint-Symphorien', 'Spiennes', 'Villers-Saint-Ghislain'],
    ville: "Mons associe un centre historique de maisons anciennes et d'hôtels de maître, autour de la Grand-Place et du beffroi classé au patrimoine mondial de l'UNESCO, à des sections plus résidentielles comme Hyon, Nimy, Ghlin ou Saint-Symphorien. Jemappes, Cuesmes et Flénu, au sud-ouest, gardent de nombreuses maisons de corons en brique héritées du Borinage minier.",
    metier: {
      metallerie: "Dans l'intra-muros, les grilles, garde-corps et ferronneries visibles depuis la rue doivent s'accorder au bâti ancien, et le service urbanisme de la Ville de Mons peut être consulté avant les travaux. En périphérie, les demandes portent surtout sur les portails, les clôtures, les carports et les pergolas.",
      menuiserie: "Les maisons du centre historique de Mons demandent souvent des châssis en bois ou d'aspect bois, avec des divisions qui respectent la façade d'origine. Dans les sections résidentielles, on remplace plutôt d'anciens châssis par du PVC ou de l'aluminium et on ajoute des volets roulants ou une nouvelle porte de garage.",
      vitrerie: "À Mons, les demandes vont du double vitrage dans les châssis anciens du centre aux vitrines des commerces de la rue de la Chaussée et des rues voisines, en passant par les vitres cassées et les parois de douche.",
    },
  },
  {
    slug: 'namur-5000',
    sections: ['Namur centre', 'Beez', 'Belgrade', 'Bouge', 'Champion', 'Dave', 'Erpent', 'Flawinne', 'Jambes', 'Lives-sur-Meuse', 'Malonne', 'Naninne', 'Saint-Servais', 'Salzinnes', 'Suarlée', 'Temploux', 'Vedrin', 'Wépion'],
    ville: "Capitale de la Wallonie, Namur s'étend au confluent de la Sambre et de la Meuse, au pied de la citadelle. Le centre ancien compte des maisons en brique et pierre bleue, Jambes et Salzinnes des maisons de ville. Wépion, Malonne, Bouge, Erpent ou Vedrin accueillent surtout des villas et des maisons quatre façades, souvent sur des terrains en pente.",
    metier: {
      metallerie: "Sur les coteaux de Wépion, Malonne ou Dave, les maisons demandent souvent des garde-corps, des escaliers extérieurs et des rampes. Ailleurs à Namur, les portails, les clôtures, les carports et les pergolas sont les ouvrages les plus demandés.",
      menuiserie: "À Namur, on pose des châssis en bois ou en aluminium sur les maisons de caractère en pierre, et du PVC sur les constructions plus récentes. Volets roulants, portes d'entrée et portes de garage complètent la plupart des projets.",
      vitrerie: "Double vitrage, vitres cassées et parois de douche sont les demandes les plus courantes à Namur. Les garde-corps en verre sont fréquents pour les terrasses avec vue sur la Meuse, à Wépion ou à Jambes.",
    },
  },
  {
    slug: 'nivelles-1400',
    sections: ['Nivelles', 'Baulers', 'Bornival', 'Monstreux', 'Thines'],
    ville: "Nivelles, ville de la collégiale Sainte-Gertrude, a un centre ancien compact entouré de quartiers résidentiels et de quatre villages : Baulers, Bornival, Monstreux et Thines. Les maisons de ville du centre côtoient en périphérie de nombreuses maisons trois et quatre façades et des lotissements récents.",
    metier: {
      metallerie: "À Nivelles, les maisons quatre façades demandent surtout des portails coulissants, souvent motorisés, des portes de garage, des pergolas et des carports. Dans le centre, ce sont plutôt des garde-corps et des grilles.",
      menuiserie: "Les projets de menuiserie à Nivelles portent souvent sur de grandes baies vitrées, des châssis en aluminium, des volets roulants et des portes de garage sectionnelles.",
      vitrerie: "À Nivelles, on demande surtout du double vitrage, des parois de douche, des garde-corps en verre et le remplacement de vitres cassées.",
    },
  },
  {
    slug: 'waterloo-1410',
    sections: ['Waterloo centre', 'Mont-Saint-Jean', 'Joli-Bois'],
    ville: "Commune résidentielle du Brabant wallon dont le nom reste attaché à la bataille de 1815, Waterloo compte surtout des villas quatre façades sur de grands jardins, notamment vers Mont-Saint-Jean et Joli-Bois. Le centre commerçant s'étire le long de la chaussée de Bruxelles.",
    metier: {
      metallerie: "À Waterloo, les portails coulissants motorisés, les clôtures, les pergolas bioclimatiques et les carports sont les demandes les plus fréquentes, avec les garde-corps de terrasse et d'escalier.",
      menuiserie: "Les villas de Waterloo demandent souvent de grandes baies coulissantes en aluminium, des châssis à haute isolation, des portes de garage sectionnelles et des volets roulants.",
      vitrerie: "À Waterloo, les demandes portent sur les grandes surfaces vitrées, le triple vitrage, les garde-corps en verre, les parois de douche sur mesure et les crédences en verre.",
    },
  },
  {
    slug: 'wavre-1300',
    sections: ['Wavre', 'Bierges', 'Limal'],
    ville: "Chef-lieu du Brabant wallon, Wavre regroupe Wavre, Bierges et Limal le long de la Dyle. Le centre compte des maisons de ville anciennes, tandis que les quartiers résidentiels et Limal accueillent surtout des maisons trois et quatre façades.",
    metier: {
      metallerie: "À Wavre, on installe surtout des portails, des clôtures, des pergolas et des carports pour les maisons trois et quatre façades, et des garde-corps de balcon dans le centre.",
      menuiserie: "Les projets de menuiserie à Wavre portent sur le remplacement de châssis par du PVC ou de l'aluminium, les baies vitrées, les volets roulants et les portes de garage.",
      vitrerie: "À Wavre, les demandes les plus courantes sont le double vitrage, les vitres cassées, les parois de douche et les garde-corps en verre.",
    },
  },
  {
    slug: 'binche-7130',
    sections: ['Binche', 'Bray', 'Buvrinnes', 'Épinois', 'Leval-Trahegnies', 'Péronnes-lez-Binche', 'Ressaix', 'Waudrez'],
    ville: "Binche, connue pour son carnaval et ses Gilles, garde un centre ancien entouré de remparts médiévaux. Autour, Bray, Buvrinnes, Épinois, Leval-Trahegnies, Péronnes, Ressaix et Waudrez mêlent anciennes maisons ouvrières en brique et maisons plus récentes.",
    metier: {
      metallerie: "À Binche, les demandes portent sur les portes de garage, les portails, les clôtures et les pergolas, et sur des grilles ou garde-corps accordés au bâti ancien dans le centre.",
      menuiserie: "Le remplacement des châssis des maisons en brique de Binche et de ses sections est la demande principale, avec les volets et les portes d'entrée.",
      vitrerie: "À Binche, on demande surtout du double vitrage, le remplacement de vitres cassées, des vitrines de commerce et des parois de douche.",
    },
  },
  {
    slug: 'fleurus-6220',
    sections: ['Fleurus', 'Brye', 'Heppignies', 'Lambusart', 'Saint-Amand', 'Wagnelée', 'Wanfercée-Baulet', 'Wangenies'],
    ville: "Au nord-est de Charleroi, Fleurus regroupe huit anciennes communes. Le centre, Lambusart et Wanfercée-Baulet comptent beaucoup de maisons mitoyennes en brique, alors que Brye, Wagnelée ou Saint-Amand, plus rurales, ont des fermettes et des maisons quatre façades.",
    metier: {
      metallerie: "À Fleurus, on demande des portes de garage et des pergolas pour les maisons mitoyennes, et des portails, des clôtures et des carports dans les villages plus ruraux.",
      menuiserie: "Les projets de menuiserie à Fleurus portent surtout sur le remplacement des châssis, les volets roulants, les portes d'entrée et les portes de garage.",
      vitrerie: "À Fleurus, les demandes courantes sont le double vitrage, les vitres cassées et les parois de douche.",
    },
  },
  {
    slug: 'chatelet-6200',
    sections: ['Châtelet', 'Châtelineau', 'Bouffioulx'],
    ville: "À l'est de Charleroi, sur la Sambre, Châtelet regroupe Châtelet, Châtelineau et Bouffioulx, village connu pour ses poteries en grès. Les maisons mitoyennes en brique dominent dans les centres, avec des quartiers plus récents sur les hauteurs.",
    metier: {
      metallerie: "À Châtelet, les demandes portent sur les portes de garage, les grilles de défense, les pergolas et les garde-corps, et sur des portails et clôtures dans les quartiers plus récents.",
      menuiserie: "À Châtelet et Châtelineau, le remplacement de châssis anciens par des châssis PVC ou aluminium isolants est la demande principale, avec les volets et les portes d'entrée.",
      vitrerie: "À Châtelet, on demande surtout du double vitrage, du vitrage de sécurité pour les rez-de-chaussée, le remplacement de vitres cassées et des parois de douche.",
    },
  },
  {
    slug: 'braine-l-alleud-1420',
    sections: ["Braine-l'Alleud", 'Lillois-Witterzée', 'Ophain-Bois-Seigneur-Isaac'],
    ville: "Braine-l'Alleud, qui abrite la Butte du Lion, regroupe Braine-l'Alleud, Lillois-Witterzée et Ophain-Bois-Seigneur-Isaac. Commune résidentielle du Brabant wallon, elle compte beaucoup de maisons trois et quatre façades, des lotissements récents et des fermes en carré dans les villages.",
    metier: {
      metallerie: "À Braine-l'Alleud, les portails coulissants motorisés, les clôtures, les pergolas et les carports sont les demandes les plus fréquentes.",
      menuiserie: "Les projets de menuiserie à Braine-l'Alleud portent sur les baies vitrées, les châssis en aluminium ou PVC, les volets roulants et les portes de garage sectionnelles.",
      vitrerie: "À Braine-l'Alleud, on demande surtout du double ou triple vitrage, des parois de douche, des garde-corps en verre et le remplacement de vitres cassées.",
    },
  },
  {
    slug: 'courcelles-6180',
    sections: ['Courcelles', 'Gouy-lez-Piéton', 'Souvret', 'Trazegnies'],
    ville: "À l'ouest de Charleroi, Courcelles regroupe Courcelles, Gouy-lez-Piéton, Souvret et Trazegnies, connue pour son château. L'habitat mêle maisons mitoyennes en brique des anciens quartiers miniers et maisons trois et quatre façades plus récentes.",
    metier: {
      metallerie: "À Courcelles, on demande des portes de garage, des pergolas et des carports, et des portails et clôtures pour les maisons quatre façades.",
      menuiserie: "Les projets de menuiserie à Courcelles portent surtout sur le remplacement des châssis, les volets roulants, les portes d'entrée et les portes de garage.",
      vitrerie: "À Courcelles, les demandes courantes sont le double vitrage, les vitres cassées et les parois de douche.",
    },
  },
];

export const SLUGS_POLES_BE = new Set(POLES_BE.map((p) => p.slug));
