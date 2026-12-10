"use client";

import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./SiteHeader";

export function ShopLocked() {
  return (
    <div className="theme-home">
      <main className="editorial-shell shop-locked">
        <SiteHeader />
        <section aria-labelledby="shop-locked-title">
          <Image src="/images/girl-alpha.webp" alt="" width={235} height={230} className="shop-locked-mascot" sizes="170px" />
          <span className="section-index">Merch · accès restreint</span>
          <h2 id="shop-locked-title">Oups ! Cet espace est réservé</h2>
          <p>Le merch Freebies se révèle seulement aux comptes sélectionné·es par l’équipe.</p>
          <p>Toi, en attendant : va chasser des pop-ups gratuits autour de toi.</p>
          <Link className="shop-btn" href="/">Retour aux événements du mois</Link>
        </section>
      </main>
    </div>
  );
}