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
          <div className="shop-locked-message">
            <h2 className="shop-locked-title">OUPS ! Cet espace est réservé</h2>
            <p>Le merch Freebies ne s’affiche que pour quelques pseudos choisis par l’équipe.</p>
            <p>Toi, en attendant : va chasser des pop-ups gratuits autour de toi.</p>
          </div>
          <Link className="shop-btn" href="/">Retour aux événements du mois</Link>
        </section>
      </main>
    </div>
  );
}
