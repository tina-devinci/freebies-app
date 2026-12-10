import type { EventCategory } from "./events";

export const UPCOMING_MONTHS = ["Janvier", "Février", "Mars"] as const;
export type UpcomingMonth = (typeof UPCOMING_MONTHS)[number];

export interface UpcomingEvent {
  id: string;
  month: UpcomingMonth;
  dow: string;
  day: number;
  cat: EventCategory;
  hours: string;
  title: string;
  what: string;
  where: string;
  about: string;
  opens: string;
  fans: number;
  code: string;
}

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: "j1", month: "Janvier", dow: "Sam", day: 9, cat: "Nourriture", hours: "9h-13h",
    title: "Galette des rois pop-up", what: "1 part de galette offerte", where: "Paris 9e",
    about: "boulangerie à annoncer", opens: "2 janv.", fans: 128, code: "JAN-01",
  },
  {
    id: "j2", month: "Janvier", dow: "Mer", day: 13, cat: "Merch", hours: "10h-19h",
    title: "Goodies de l'ouverture des soldes", what: "Tote bag aux 100 premiers", where: "Le Marais, 3e",
    about: "marque de mode à annoncer", opens: "7 janv.", fans: 96, code: "JAN-02",
  },
  {
    id: "j3", month: "Janvier", dow: "Sam", day: 23, cat: "Beauté", hours: "11h-18h",
    title: "Bar skincare spécial hiver", what: "Mini crème hydratante offerte", where: "Paris 1er",
    about: "marque de skincare à annoncer", opens: "16 janv.", fans: 214, code: "JAN-03",
  },
  {
    id: "j4", month: "Janvier", dow: "Ven", day: 29, cat: "Concerts gratuits", hours: "19h-22h",
    title: "Concert gratuit de fin janvier", what: "Live gratuit", where: "Paris 11e",
    about: "artistes à annoncer", opens: "22 janv.", fans: 301, code: "JAN-04",
  },
  {
    id: "f1", month: "Février", dow: "Sam", day: 6, cat: "Grande distrib", hours: "9h-20h",
    title: "Semaine découverte bio", what: "Panier de produits offerts", where: "Paris 11e",
    about: "enseigne à annoncer", opens: "30 janv.", fans: 87, code: "FEV-01",
  },
  {
    id: "f2", month: "Février", dow: "Sam", day: 13, cat: "Beauté", hours: "12h-19h",
    title: "Pop-up Saint-Valentin", what: "Baume à lèvres offert", where: "Paris 2e",
    about: "marque de lip care à annoncer", opens: "6 févr.", fans: 342, code: "FEV-02",
  },
  {
    id: "f3", month: "Février", dow: "Dim", day: 14, cat: "Nourriture", hours: "14h-18h",
    title: "Dégustation chocolats", what: "3 chocolats offerts", where: "Paris 6e",
    about: "chocolatier à annoncer", opens: "7 févr.", fans: 176, code: "FEV-03",
  },
  {
    id: "f4", month: "Février", dow: "Sam", day: 27, cat: "Drops", hours: "11h-13h",
    title: "Drop édition limitée", what: "50 pièces offertes aux premiers", where: "Paris 11e",
    about: "marque à annoncer", opens: "20 févr.", fans: 458, code: "FEV-04",
  },
  {
    id: "m1", month: "Mars", dow: "Sam", day: 6, cat: "Drops", hours: "10h-18h",
    title: "Drop merch fashion week", what: "Pièces capsule offertes", where: "Paris 8e",
    about: "maison de mode à annoncer", opens: "27 févr.", fans: 512, code: "MAR-01",
  },
  {
    id: "m2", month: "Mars", dow: "Sam", day: 20, cat: "Beauté", hours: "11h-19h",
    title: "Bar à parfums de printemps", what: "Échantillon de parfum offert", where: "Paris 1er",
    about: "marque de parfum à annoncer", opens: "13 mars", fans: 233, code: "MAR-02",
  },
  {
    id: "m3", month: "Mars", dow: "Dim", day: 21, cat: "Nourriture", hours: "10h-15h",
    title: "Brunch pop-up", what: "1 boisson + 1 viennoiserie offertes", where: "Le Marais, 3e",
    about: "café à annoncer", opens: "14 mars", fans: 149, code: "MAR-03",
  },
  {
    id: "m4", month: "Mars", dow: "Sam", day: 27, cat: "Concerts gratuits", hours: "18h-22h",
    title: "Concert gratuit de printemps", what: "Live en plein air", where: "Paris 19e",
    about: "artistes à annoncer", opens: "20 mars", fans: 388, code: "MAR-04",
  },
  {
    id: "j5", month: "Janvier", dow: "Jeu", day: 14, cat: "Beauté", hours: "10h-18h",
    title: "Atelier botanique · soins plantes", what: "Mini plante offerte aux premiers inscrits", where: "Paris 10e",
    about: "jardinerie urbaine à annoncer", opens: "7 janv.", fans: 142, code: "JAN-05",
  },
  {
    id: "j6", month: "Janvier", dow: "Ven", day: 22, cat: "Concerts gratuits", hours: "20h-23h",
    title: "Concert acoustique de mi-janvier", what: "Live gratuit + bon d’achat offerts", where: "Paris 18e",
    about: "collectif musical à annoncer", opens: "15 janv.", fans: 208, code: "JAN-06",
  },
  {
    id: "f5", month: "Février", dow: "Jeu", day: 18, cat: "Drops", hours: "18h-22h",
    title: "Club vinyle · disco box", what: "Disco box collectorisée pour les 50 premiers", where: "Canal Saint-Martin, 10e",
    about: "sélection vinyles à annoncer", opens: "11 févr.", fans: 173, code: "FEV-05",
  },
  {
    id: "f6", month: "Février", dow: "Sam", day: 27, cat: "Nourriture", hours: "11h-15h",
    title: "Brunch cheesecake & café", what: "1 cheesecake offert par ticket Freebies", where: "Batignolles, 17e",
    about: "pâtisserie française à annoncer", opens: "20 févr.", fans: 265, code: "FEV-06",
  },
  {
    id: "m5", month: "Mars", dow: "Ven", day: 5, cat: "Merch", hours: "12h-19h",
    title: "Casquette Club · drop merch", what: "Casquette brodée pour les 100 premiers", where: "Paris 11e",
    about: "maison de mode à annoncer", opens: "26 févr.", fans: 129, code: "MAR-05",
  },
  {
    id: "m6", month: "Mars", dow: "Dim", day: 14, cat: "Beauté", hours: "11h-19h",
    title: "Pop-up maquillage sur mesure", what: "Essai personnalisé + mini gloss offerts", where: "Forum des Halles, 1er",
    about: "maison de beauté à annoncer", opens: "7 mars", fans: 187, code: "MAR-06",
  },
];
