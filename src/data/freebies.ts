export type FreebieCategory =
  | "Tout"
  | "Échantillons"
  | "Pop-ups & Café"
  | "Musées & Culture"
  | "Dégustations";

export type NeighborhoodId = "paris-9" | "paris-11" | "marais";

export type SkinType = "Peau mixte" | "Peau sèche" | "Peau sensible" | "Peau grasse" | "Tous types";

export type InterestTag =
  | "Skincare & Beauté"
  | "Café & Matcha"
  | "Art & Musées"
  | "Food & Pâtisserie"
  | "Parfums & Pop-ups";

export interface UserProfile {
  name: string;
  neighborhood: NeighborhoodId;
  skinType: SkinType;
  interests: InterestTag[];
  maxDistanceMeters: number;
}

export interface FreebieItem {
  id: string;
  title: string;
  shortSubtitle: string;
  category: Exclude<FreebieCategory, "Tout">;
  brand: string;
  neighborhood: NeighborhoodId;
  neighborhoodLabel: string;
  address: string;
  distanceMeters: number;
  endsAt: string;
  remainingTimeLabel: string;
  remainingStock: number;
  description: string;
  pickupNote: string;
  skinTypes: SkinType[];
  interestTags: InterestTag[];
  /** Percentage coordinates (0-100) on the live neighborhood SVG map */
  mapX: number;
  mapY: number;
  isFeaturedFromDeck?: boolean;
}

export interface ClaimRecord {
  freebieId: string;
  ticketCode: string;
  claimedAt: string;
  status: "active" | "used";
}

export const NEIGHBORHOODS: {
  id: NeighborhoodId;
  label: string;
  shortLabel: string;
  landmarks: [string, string, string, string];
  centerLabel: string;
}[] = [
  {
    id: "paris-9",
    label: "Paris 9e",
    shortLabel: "Paris 9e",
    landmarks: ["Pigalle", "Saint-Georges", "Trinité", "Opéra"],
    centerLabel: "Rue des Martyrs",
  },
  {
    id: "paris-11",
    label: "Paris 11e",
    shortLabel: "Paris 11e",
    landmarks: ["Oberkampf", "Parmentier", "Bastille", "Voltaire"],
    centerLabel: "Rue Oberkampf",
  },
  {
    id: "marais",
    label: "Le Marais · 3e/4e",
    shortLabel: "Le Marais",
    landmarks: ["Arts & Métiers", "Filles du Calvaire", "Saint-Paul", "Hôtel de Ville"],
    centerLabel: "Rue de Bretagne",
  },
];

export const CATEGORIES: FreebieCategory[] = [
  "Tout",
  "Échantillons",
  "Pop-ups & Café",
  "Musées & Culture",
  "Dégustations",
];

export const SKIN_TYPES: SkinType[] = [
  "Peau mixte",
  "Peau sèche",
  "Peau sensible",
  "Peau grasse",
  "Tous types",
];

export const INTEREST_OPTIONS: InterestTag[] = [
  "Skincare & Beauté",
  "Café & Matcha",
  "Art & Musées",
  "Food & Pâtisserie",
  "Parfums & Pop-ups",
];

export const DEFAULT_PROFILE: UserProfile = {
  name: "Camille",
  neighborhood: "paris-9",
  skinType: "Peau sensible",
  interests: ["Skincare & Beauté", "Café & Matcha", "Art & Musées"],
  maxDistanceMeters: 2000,
};

export const FREEBIES: FreebieItem[] = [
  {
    id: "serum-hydratant-9e",
    title: "Sérum hydratant",
    shortSubtitle: "Échantillon · 300 m",
    category: "Échantillons",
    brand: "Atelier Botanique",
    neighborhood: "paris-9",
    neighborhoodLabel: "Paris 9e",
    address: "42 Rue des Martyrs, 75009 Paris",
    distanceMeters: 300,
    endsAt: "19h30",
    remainingTimeLabel: "Finit à 19h30",
    remainingStock: 18,
    description:
      "Dose d'essai 5 ml d'acide hyaluronique + niacinamide formulée pour apaiser et hydrater sans fini gras.",
    pickupNote:
      "Présente ton pass Freebie au comptoir soin pour récupérer ton flacon test.",
    skinTypes: ["Peau sensible", "Peau sèche", "Peau mixte"],
    interestTags: ["Skincare & Beauté"],
    mapX: 46,
    mapY: 38,
    isFeaturedFromDeck: true,
  },
  {
    id: "popup-cafe-9e",
    title: "Pop-up café",
    shortSubtitle: "1 boisson offerte · 650 m",
    category: "Pop-ups & Café",
    brand: "Maison Cortado × Oatly",
    neighborhood: "paris-9",
    neighborhoodLabel: "Paris 9e",
    address: "18 Avenue Trudaine, 75009 Paris",
    distanceMeters: 650,
    endsAt: "18h00",
    remainingTimeLabel: "Finit à 18h00",
    remainingStock: 24,
    description:
      "Un latte avoine ou iced matcha préparé minute offert à l'occasion de l'ouverture du kiosque éphémère.",
    pickupNote: "Valable sur présentation du QR code avant épuisement du quota du jour.",
    skinTypes: ["Tous types"],
    interestTags: ["Café & Matcha", "Parfums & Pop-ups"],
    mapX: 64,
    mapY: 31,
    isFeaturedFromDeck: true,
  },
  {
    id: "musee-gratuit-9e",
    title: "Musée",
    shortSubtitle: "Gratuit ce soir · 1,2 km",
    category: "Musées & Culture",
    brand: "Nocturne Vie Romantique",
    neighborhood: "paris-9",
    neighborhoodLabel: "Paris 9e",
    address: "16 Rue Chaptal, 75009 Paris",
    distanceMeters: 1200,
    endsAt: "21h30",
    remainingTimeLabel: "Gratuit jusqu'à 21h30",
    remainingStock: 42,
    description:
      "Accès libre aux collections permanentes et à l'exposition temporaire en nocturne, avec visite audio offerte.",
    pickupNote: "Entrée coupe-file sur présentation de ta réservation Freebies.",
    skinTypes: ["Tous types"],
    interestTags: ["Art & Musées"],
    mapX: 31,
    mapY: 26,
    isFeaturedFromDeck: true,
  },
  {
    id: "creme-spf-9e",
    title: "Fluide solaire SPF50+",
    shortSubtitle: "Échantillon · 480 m",
    category: "Échantillons",
    brand: "Labo Solaire Paris",
    neighborhood: "paris-9",
    neighborhoodLabel: "Paris 9e",
    address: "9 Rue Saint-Lazare, 75009 Paris",
    distanceMeters: 480,
    endsAt: "20h00",
    remainingTimeLabel: "Finit à 20h00",
    remainingStock: 11,
    description:
      "Tube découverte 10 ml invisible sans traces blanches, testé dermatologiquement sur peaux réactives.",
    pickupNote: "Retrait immédiat à l'espace parapharmacie partenaire.",
    skinTypes: ["Peau sensible", "Peau grasse", "Peau mixte"],
    interestTags: ["Skincare & Beauté"],
    mapX: 37,
    mapY: 63,
  },
  {
    id: "brioche-feuilletee-9e",
    title: "Dégustation brioche",
    shortSubtitle: "1 pièce offerte · 790 m",
    category: "Dégustations",
    brand: "Boulangerie Lorette",
    neighborhood: "paris-9",
    neighborhoodLabel: "Paris 9e",
    address: "27 Rue Notre-Dame de Lorette, 75009 Paris",
    distanceMeters: 790,
    endsAt: "17h45",
    remainingTimeLabel: "Finit à 17h45",
    remainingStock: 9,
    description:
      "Dégustation de la nouvelle fournée feuilletée fleur d'oranger & praliné noisette sortie du four.",
    pickupNote: "1 part individuelle par profil tant que la fournée est disponible.",
    skinTypes: ["Tous types"],
    interestTags: ["Food & Pâtisserie", "Café & Matcha"],
    mapX: 56,
    mapY: 57,
  },
  {
    id: "parfum-floral-9e",
    title: "Miniature eau de parfum",
    shortSubtitle: "Échantillon · 1,4 km",
    category: "Échantillons",
    brand: "Maison Iris",
    neighborhood: "paris-9",
    neighborhoodLabel: "Paris 9e",
    address: "40 Boulevard Haussmann, 75009 Paris",
    distanceMeters: 1400,
    endsAt: "20h30",
    remainingTimeLabel: "Finit à 20h30",
    remainingStock: 16,
    description:
      "Vaporisateur 2 ml néroli, figue verte et musc blanc remis avec diagnostic olfactif express de 2 min.",
    pickupNote: "Stand rez-de-chaussée porte Lafayette.",
    skinTypes: ["Tous types"],
    interestTags: ["Parfums & Pop-ups", "Skincare & Beauté"],
    mapX: 43,
    mapY: 79,
  },
  {
    id: "matcha-oberkampf-11",
    title: "Pop-up Matcha glacé",
    shortSubtitle: "1 boisson offerte · 350 m",
    category: "Pop-ups & Café",
    brand: "Kissa Studio",
    neighborhood: "paris-11",
    neighborhoodLabel: "Paris 11e",
    address: "84 Rue Oberkampf, 75011 Paris",
    distanceMeters: 350,
    endsAt: "18h30",
    remainingTimeLabel: "Finit à 18h30",
    remainingStock: 15,
    description:
      "Matcha cérémonial d'Uji fouetté sur glace avec lait végétal pour célébrer le pop-up céramique.",
    pickupNote: "Montre ton pass au bar d'entrée.",
    skinTypes: ["Tous types"],
    interestTags: ["Café & Matcha", "Parfums & Pop-ups"],
    mapX: 49,
    mapY: 42,
  },
  {
    id: "baume-levres-11",
    title: "Baume réparateur",
    shortSubtitle: "Échantillon · 520 m",
    category: "Échantillons",
    brand: "Nectar Pur",
    neighborhood: "paris-11",
    neighborhoodLabel: "Paris 11e",
    address: "112 Avenue Parmentier, 75011 Paris",
    distanceMeters: 520,
    endsAt: "19h00",
    remainingTimeLabel: "Finit à 19h00",
    remainingStock: 21,
    description:
      "Mini format 4 ml au beurre de karité brut et céramides, idéal pour peaux sèches et sensibles.",
    pickupNote: "À retirer au corner beauté responsable.",
    skinTypes: ["Peau sèche", "Peau sensible"],
    interestTags: ["Skincare & Beauté"],
    mapX: 66,
    mapY: 58,
  },
  {
    id: "expo-photo-11",
    title: "Atelier des Lumières · Off",
    shortSubtitle: "Gratuit ce soir · 950 m",
    category: "Musées & Culture",
    brand: "Galerie Saint-Maur",
    neighborhood: "paris-11",
    neighborhoodLabel: "Paris 11e",
    address: "38 Rue Saint-Maur, 75011 Paris",
    distanceMeters: 950,
    endsAt: "21h00",
    remainingTimeLabel: "Finit à 21h00",
    remainingStock: 30,
    description:
      "Vernissage ouvert et projection immersive autour de la data visualisation et du design génératif.",
    pickupNote: "Accès direct avec ton QR code Freebies.",
    skinTypes: ["Tous types"],
    interestTags: ["Art & Musées"],
    mapX: 34,
    mapY: 66,
  },
  {
    id: "gel-nettoyant-marais",
    title: "Gel nettoyant doux",
    shortSubtitle: "Échantillon · 280 m",
    category: "Échantillons",
    brand: "Dermo Clean",
    neighborhood: "marais",
    neighborhoodLabel: "Le Marais",
    address: "31 Rue de Bretagne, 75003 Paris",
    distanceMeters: 280,
    endsAt: "19h45",
    remainingTimeLabel: "Finit à 19h45",
    remainingStock: 14,
    description:
      "Format voyage 15 ml sans sulfate au zinc et aloé vera pour purifier sans tirailler.",
    pickupNote: "Demande ton kit au comptoir pop-up.",
    skinTypes: ["Peau mixte", "Peau grasse", "Peau sensible"],
    interestTags: ["Skincare & Beauté"],
    mapX: 52,
    mapY: 36,
  },
  {
    id: "cookie-marais",
    title: "Dégustation cookie sésame",
    shortSubtitle: "1 cookie offert · 590 m",
    category: "Dégustations",
    brand: "Four & Tahini",
    neighborhood: "marais",
    neighborhoodLabel: "Le Marais",
    address: "14 Rue des Archives, 75004 Paris",
    distanceMeters: 590,
    endsAt: "18h15",
    remainingTimeLabel: "Finit à 18h15",
    remainingStock: 8,
    description:
      "Cookie tiède chocolat noir 70% et sésame noir torréfié offert aux 100 premières demandes.",
    pickupNote: "Retrait rapide file dédiée Freebies.",
    skinTypes: ["Tous types"],
    interestTags: ["Food & Pâtisserie"],
    mapX: 41,
    mapY: 64,
  },
  {
    id: "musee-carnavalet-marais",
    title: "Musée Carnavalet",
    shortSubtitle: "Gratuit · 840 m",
    category: "Musées & Culture",
    brand: "Ville de Paris",
    neighborhood: "marais",
    neighborhoodLabel: "Le Marais",
    address: "23 Rue de Sévigné, 75003 Paris",
    distanceMeters: 840,
    endsAt: "18h00",
    remainingTimeLabel: "Ouvert jusqu'à 18h00",
    remainingStock: 50,
    description:
      "Collections permanentes de l'histoire de Paris en accès libre avec guide express des salles phares.",
    pickupNote: "Présente ton pass pour recevoir le livret papier offert.",
    skinTypes: ["Tous types"],
    interestTags: ["Art & Musées"],
    mapX: 70,
    mapY: 54,
  },
];

export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${meters} m`;
  }
  const km = (meters / 1000).toFixed(1).replace(".", ",");
  return `${km} km`;
}

export function getProfileMatchReasons(
  item: FreebieItem,
  profile: UserProfile
): string[] {
  const reasons: string[] = [];

  if (
    item.category === "Échantillons" &&
    (item.skinTypes.includes(profile.skinType) || item.skinTypes.includes("Tous types"))
  ) {
    if (profile.skinType !== "Tous types" && item.skinTypes.includes(profile.skinType)) {
      reasons.push(profile.skinType);
    }
  }

  for (const tag of item.interestTags) {
    if (profile.interests.includes(tag) && !reasons.includes(tag)) {
      reasons.push(tag);
    }
  }

  return reasons;
}

export function generateTicketCode(freebieId: string): string {
  let hash = 0;
  for (let i = 0; i < freebieId.length; i += 1) {
    hash = (hash * 31 + freebieId.charCodeAt(i)) % 9000;
  }
  const suffix = String(1000 + hash).padStart(4, "0");
  return `FRB-${suffix}`;
}
