"use client";

import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./SiteHeader";

export function ShopLocked() {
  return (
    <div className="theme-home">
      <main className="editorial-shell shop-locked">
        <SiteHeader />
        <section aria-label="Accès merch restreint">
          <Image src="/images/girl-alpha.webp" alt="" width={235} height={230} className="shop-locked-mascot" sizes="170px" />
          <h2 className="sr-only">Cet espace est réservé</h2>
          <div className="shop-locked-message">
            <p>Le merch Freebies se révèle seulement aux comptes sélectionné·es par l’équipe.</p>
            <p>Toi, en attendant : va chasser des pop-ups gratuits autour de toi.</p>
          </div>
          <Link className="shop-btn" href="/">Retour aux événements du mois</Link>
        </section>
      </main>
    </div>
  );
}
