export interface ShopColor {
  name: string;
  hex: string;
}

export interface ShopProduct {
  id: string;
  name: string;
  price: number;
  /** familles de couleurs disponibles, pour filtrer la vitrine */
  families: string[];
  /** planche grille à découper par coloris quand le produit en a une seule image */
  sheet?: { cols: number; rows: number };
  description: string;
  details: string[];
  colors: ShopColor[];
  images: string[];
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "casquette",
    name: "Casquette « Freebies »",
    price: 25,
    families: ["Neutres", "Bleus", "Roses", "Rouges", "Noirs"],
    sheet: { cols: 3, rows: 2 },
    description:
      "Casquette six panneaux en coton brossé, broderie FREEBIES sur le devant et fermeture ajustable. Tous les coloris sont déclenchés sur le visuel : choisis ton camp.",
    details: [
      "Coton bio brossé 100 %",
      "Broderie haute densité",
      "Fermeture métal ajustable",
      "Lavable à 30 °",
    ],
    colors: [
      { name: "Crème", hex: "#EFE9DC" },
      { name: "Bleu ciel", hex: "#A8CCEF" },
      { name: "Marron", hex: "#6B4A32" },
      { name: "Rose pastel", hex: "#F2AFC4" },
      { name: "Bordeaux", hex: "#8E2338" },
      { name: "Noir", hex: "#1A1A1A" },
    ],
    images: ["/images/shop/casquette.png"],
  },
  {
    id: "gourde",
    name: "Gourde isotherme « Freebies »",
    price: 29,
    families: ["Neutres", "Bleus", "Roses", "Rouges", "Noirs"],
    sheet: { cols: 3, rows: 2 },
    description:
      "Gourde isotherme à double paroi 500 ml, finition acier brossé, capuchon étanche et porte-charm étoile. Frais 24 h, chaud 12 h — elle tient la journée comme les files d'attente aux pop-ups.",
    details: [
      "Acier inoxydable double paroi 500 ml",
      "Capuchon étanche sans fuite",
      "Charme étoile amovible",
      "Ne garde pas les traces de doigts",
    ],
    colors: [
      { name: "Acier", hex: "#B9BEC4" },
      { name: "Crème", hex: "#EFE9DC" },
      { name: "Bleu ciel", hex: "#A8CCEF" },
      { name: "Rose", hex: "#F2AFC4" },
      { name: "Marron", hex: "#6B4A32" },
      { name: "Bordeaux", hex: "#8E2338" },
    ],
    images: ["/images/shop/gourde-coloris.png"],
  },
  {
    id: "tasse",
    name: "Tasse « Freebies »",
    price: 14,
    families: ["Neutres", "Bleus", "Roses", "Rouges"],
    sheet: { cols: 3, rows: 2 },
    description:
      "Tasse en grès émaillé 350 ml, impression FREEBIES cuite au four et anse confortable. Celle du café du matin avant d'aller chasser un drop.",
    details: [
      "Grès émaillé 350 ml",
      "Impression cuite au four, inusable",
      "Passe au lave-vaisselle",
    ],
    colors: [
      { name: "Crème · anse rose", hex: "#EFE9DC" },
      { name: "Bleu ciel", hex: "#A8CCEF" },
      { name: "Crème · anse marron", hex: "#E4D9C6" },
      { name: "Rose vif", hex: "#F2AFC4" },
      { name: "Bordeaux", hex: "#8E2338" },
      { name: "Acier · intérieur bleu", hex: "#B9BEC4" },
    ],
    images: ["/images/shop/tasse.png"],
  },
  {
    id: "tote-trendy",
    name: "Tote bag trendy « Freebies »",
    price: 12,
    families: ["Roses", "Noirs"],
    description:
      "Tote bag ample en toile épaisse 12 oz, grand format sérigraphié et coutures renforcées. Celui qu'on balance sur l'épaule et qu'on ne rend plus.",
    details: [
      "Toile coton épaisse 12 oz",
      "Sérigraphie grand format",
      "Anses longues portées épaule",
    ],
    colors: [
      { name: "Noir", hex: "#1A1A1A" },
      { name: "Rose", hex: "#F2AFC4" },
    ],
    images: ["/images/shop/tote-trendy-noir.png", "/images/shop/tote-trendy-rose.png"],
  },
  {
    id: "tote-essential",
    name: "Tote bag essential « Freebies »",
    price: 9,
    families: ["Roses", "Noirs"],
    description:
      "Le basique du vestiaire : coton naturel non teint, impression minimale, format A4 accepté. Le FREEBIES du quotidien, sans ostentation.",
    details: [
      "Coton naturel non teint",
      "Marque discrète une face",
      "Format A4 accepté",
    ],
    colors: [
      { name: "Noir", hex: "#1A1A1A" },
      { name: "Rose", hex: "#F2AFC4" },
    ],
    images: ["/images/shop/tote-simple-noir.png", "/images/shop/tote-simple-rose.png"],
  },
  {
    id: "tshirt",
    name: "T-shirt « Freebies »",
    price: 22,
    families: ["Neutres", "Bleus"],
    description:
      "Jersey lourd 240 g, coupe boîte unisexe et sérigraphie FREEBIES poitrine. Lavé à l'envers, il traversera toutes les saisons des pop-ups.",
    details: [
      "Jersey lourd 240 g, coupe boîte",
      "Sérigraphie poitrine durable",
      "Tailles XS à XXL",
    ],
    colors: [
      { name: "Blanc", hex: "#FAFAF7" },
      { name: "Bleu", hex: "#A8CCEF" },
    ],
    images: ["/images/shop/tshirt-blanc.png", "/images/shop/tshirt-bleu.png"],
  },
];

// Le merch est ouvert à tout le monde SAUF ces pseudos (insensibles à la casse)
export const MERCH_BLOCKED = ["aps", "arthur", "rishan", "mathys"];

export function merchAccess(pseudo: string | null): boolean {
  // Invité·es et comptes vus : accès ouvert, seuls les pseudos bloqués sont exclus.
  if (!pseudo || !pseudo.trim()) return true;
  const name = pseudo.trim().toLowerCase();
  return !MERCH_BLOCKED.includes(name);
}

export const AMBASSADOR_BANNER = {
  image: "/images/shop/ambassadeurs.png",
  kicker: "Programme créateur·ices",
  title: "Ton PR kit, offert.",
  text:
    "Tu partages tes pop-ups et tes finds ? On t’envoie le kit complet et on repère tes meilleurs moments sur nos réseaux.",
  gifts: ["Gourde", "Tote", "Tee", "Casquette"],
  note: "Pas de minimum. Juste l’amour du gratuit.",
  ctaLabel: "Postuler sur Instagram",
  ctaHref: "https://www.instagram.com/freebies.paris?bqrl=MXdoNG44eGR4bzY4cQ==",
};
