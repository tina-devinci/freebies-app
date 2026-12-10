"use client";

import Link from "next/link";
import { SiteHeader } from "./SiteHeader";

export function ShopLocked() {
  return (
    <div className="theme-home">
      <main className="editorial-shell shop-locked">
        <SiteHeader />
        <section aria-labelledby="shop-locked-title">
          <span className="section-index">Merch · accès restreint</span>
          <h2 id="shop-locked-title">Espace réservé</h2>
          <p>
            Le merch se révèle seulement à certain·es : l’équipe décide qui voit les pièces du stand.
            Tu ne fais pas partie de la liste ? Va chasser des pop-ups gratuits, c’est là que tout commence.
          </p>
          <Link className="shop-btn" href="/">Retour aux événements du mois</Link>
          <p className="shop-note">Démo : l’accès se lit sur le pseudo enregistré sur cet appareil (Mon compte).</p>
        </section>
      </main>
    </div>
  );
}