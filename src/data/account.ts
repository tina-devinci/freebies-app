import type { EventCategory } from "./events";

export interface AccountTicket {
  id: string;
  date: string;
  dow: string;
  day: string;
  month: string;
  countdown: string;
  cat: EventCategory;
  title: string;
  offer: string;
  hours: string;
  where: string;
  wait: string;
  code: string;
  image: string;
  alt: string;
}

export const ACCOUNT_TICKETS: AccountTicket[] = [
  { id: "hello-kitty", date: "2026-12-09", dow: "Mer", day: "9", month: "Déc.", countdown: "Aujourd’hui", cat: "Nourriture", title: "Hello Kitty × boulangerie éphémère", offer: "1 viennoiserie Hello Kitty offerte", hours: "10h–19h", where: "Galeries Lafayette, 9e", wait: "~30 min", code: "HKT-01", image: "/images/hellokitty.jpg", alt: "Installation Hello Kitty pour une boulangerie éphémère" },
  { id: "ninho", date: "2026-12-11", dow: "Ven", day: "11", month: "Déc.", countdown: "Dans 2 jours", cat: "Merch", title: "Ninho · pop-up merch", offer: "Roue de la chance : casquette, t-shirt ou bonus", hours: "14h–20h", where: "Centre commercial, Paris 13e", wait: "~40 min", code: "NNO-91", image: "/images/ninho.jpg", alt: "Visuel du pop-up merch Ninho" },
  { id: "gta", date: "2026-12-12", dow: "Sam", day: "12", month: "Déc.", countdown: "Dans 3 jours", cat: "Drops", title: "GTA VI · roue des cadeaux", offer: "Manette, accès en ligne ou version Deluxe", hours: "10h–20h", where: "Forum des Halles, 1er", wait: "~45 min", code: "GTA-06", image: "/images/gta.jpg", alt: "Visuel du pop-up GTA VI" },
  { id: "medicube", date: "2026-12-12", dow: "Sam", day: "12", month: "Déc.", countdown: "Dans 3 jours", cat: "Beauté", title: "Medicube · bar à masques", offer: "Mini masque offert", hours: "14h–18h", where: "Forum des Halles, 1er", wait: "~25 min", code: "SKN-30", image: "/images/medicube.jpg", alt: "Bar à masques Medicube" },
  { id: "adidas", date: "2026-12-13", dow: "Dim", day: "13", month: "Déc.", countdown: "Dans 4 jours", cat: "Merch", title: "Adidas · boîte à sneakers géante", offer: "1 café + lacets personnalisés offerts", hours: "11h–19h", where: "Parvis de la Bastille, 11e", wait: "~25 min", code: "ADI-07", image: "/images/adidas.jpg", alt: "Boîte à sneakers Adidas géante" },
  { id: "organik", date: "2026-12-19", dow: "Sam", day: "19", month: "Déc.", countdown: "Dans 10 jours", cat: "Concerts gratuits", title: "Organik XXL · soirée techno", offer: "Places offertes aux premiers tickets", hours: "22h–6h", where: "Paris Nord Villepinte", wait: "~20 min", code: "ORG-19", image: "/images/organik.jpg", alt: "Visuel de la soirée Organik XXL" },
];

export interface AccountAlert {
  id: string;
  dow: string;
  day: string;
  month: string;
  cat: EventCategory;
  title: string;
  opens: string;
}

export const ACCOUNT_ALERTS: AccountAlert[] = [
  { id: "galette", dow: "Sam", day: "9", month: "Janv.", cat: "Nourriture", title: "Galette des rois pop-up", opens: "2 janv." },
  { id: "valentin", dow: "Sam", day: "13", month: "Févr.", cat: "Beauté", title: "Pop-up Saint-Valentin", opens: "6 févr." },
];

export interface RecoveredFreebie {
  id: string;
  dow: string;
  day: string;
  month: string;
  cat: EventCategory;
  title: string;
  offer: string;
  image: string;
  alt: string;
}

export const RECOVERED_FREEBIES: RecoveredFreebie[] = [
  { id: "gisou", dow: "Dim", day: "6", month: "Déc.", cat: "Beauté", title: "Gisou · honey bar", offer: "Mini huile capillaire", image: "/images/gisou.jpg", alt: "Décor du honey bar Gisou" },
  { id: "rhode", dow: "Sam", day: "5", month: "Déc.", cat: "Nourriture", title: "Rhode · café pop-up", offer: "Pâtisserie + café", image: "/images/rhode.jpg", alt: "Café et pâtisserie du pop-up Rhode" },
  { id: "teisseire", dow: "Mer", day: "2", month: "Déc.", cat: "Grande distrib", title: "Teisseire · bar à sirops", offer: "Mini sirops", image: "/images/teisseire.jpg", alt: "Bar à sirops Teisseire" },
  { id: "bakery", dow: "Mar", day: "1er", month: "Déc.", cat: "Nourriture", title: "Bakery pop-up", offer: "1 croissant", image: "/images/bakery.jpg", alt: "Affiche du pop-up de boulangerie" },
];
