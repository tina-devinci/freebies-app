"use client";

import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./SiteHeader";
import { AMBASSADOR_BANNER, SHOP_PRODUCTS } from "@/data/shop";

function euro(value: number) {
  return `${value} €`;
}

export function ShopPage() {
  return (
    <div className="theme-home">
      <main className="editorial-shell">
        <SiteHeader active="shop" />

        <section className="shop-banner" aria-labelledby="shop-banner-title">
          <div className="shop-banner-media">
            <Image src={AMBASSADOR_BANNER.image} alt="Créatrice portant le kit Freebies" fill sizes="(max-width: 900px) 100vw, 42vw" quality={90} />
          </div>
          <div className="shop-banner-copy">
            <span className="section-index">{AMBASSADOR_BANNER.kicker}</span>
            <h2 id="shop-banner-title">{AMBASSADOR_BANNER.title}</h2>
            <p>{AMBASSADOR_BANNER.text}</p>
            <div className="shop-cta-row">
              <a className="shop-btn" href={AMBASSADOR_BANNER.ctaHref} target="_blank" rel="noreferrer">
                {AMBASSADOR_BANNER.ctaLabel} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="shop-grid-title">
          <div className="section-heading shop-heading">
            <div><span className="section-index">La boutique</span><h2 id="shop-grid-title">Le merch Freebies</h2></div>
            <p>Retrait gratuit en pop-up ou expédition sous 5 jours</p>
          </div>
          <div className="shop-grid">
            {SHOP_PRODUCTS.map((product) => (
              <Link className="shop-card" href={`/boutique/${product.id}`} key={product.id}>
                <span className="shop-card-media">
                  <Image src={product.images[0]} alt={product.name} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" quality={90} />
                </span>
                <h3>{product.name}</h3>
                <span className="shop-card-price">{euro(product.price)}</span>
                <span className="shop-card-cta">Voir la pièce ↗</span>
              </Link>
            ))}
          </div>
        </section>

        <footer className="page-footer">
          <span>Freebies · Paris · 2026</span>
          <span>Boutique maquette · prix indicatifs, retours acceptés 30 jours</span>
        </footer>
      </main>
    </div>
  );
}