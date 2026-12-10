import type { Metadata } from "next";
import { ShopPage } from "@/components/ShopPage";

export const metadata: Metadata = {
  title: "La boutique Freebies — Merch & kits ambassadeurs",
  description:
    "Casquettes, gourdes, tasses, totes et t-shirts FREEBIES. Retrait gratuit en pop-up ou expédition sous 5 jours.",
};

export default function BoutiquePage() {
  return <ShopPage />;
}