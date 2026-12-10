"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { SiteHeader } from "./SiteHeader";
import { AMBASSADOR_BANNER, SHOP_PRODUCTS } from "@/data/shop";

const PRICE_BANDS = [
  { id: "all", label: "Tout" },
  { id: "under15", label: "− de 15 €" },
  { id: "15-25", label: "15 à 25 €" },
  { id: "over25", label: "+ de 25 €" },
] as const;

const SORTS = [
  { id: "recent", label: "Récents" },
  { id: "price-asc", label: "Prix ↑" },
  { id: "price-desc", label: "Prix ↓" },
] as const;

const FAMILIES = ["Tout", "Neutres", "Bleus", "Roses", "Rouges", "Noirs"] as const;

type PriceBand = (typeof PRICE_BANDS)[number]["id"];
type SortMode = (typeof SORTS)[number]["id"];

export function ShopPage() {
  const [priceBand, setPriceBand] = useState<PriceBand>("all");
  const [sort, setSort] = useState<SortMode>("recent");
  const [family, setFamily] = useState<(typeof FAMILIES)[number]>("Tout");

  const products = useMemo(() => {
    const filtered = SHOP_PRODUCTS.filter((product) => {
      if (priceBand === "under15" && product.price >= 15) return false;
      if (priceBand === "15-25" && (product.price < 15 || product.price > 25)) return false;
      if (priceBand === "over25" && product.price <= 25) return false;
      if (family !== "Tout" && !product.families.includes(family)) return false;
      return true;
    });
    if (sort === "price-asc") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered; // ordre du tableau = nouveauté récente d'abord
  }, [priceBand, sort, family]);

  return (
    <div className="theme-home">
      <main className="editorial-shell">
        <SiteHeader active="shop" />

        <section className="shop-banner" aria-labelledby="shop-banner-title">
          <div className="shop-banner-media">
            <Image src={AMBASSADOR_BANNER.image} alt="Créatrice portant le kit Freebies" fill sizes="(max-width: 900px) 100vw, 30vw" quality={90} />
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

          <div className="shop-filters">
            <div className="shop-filter-row" role="group" aria-label="Filtrer par prix">
              <span className="shop-filter-label">Prix</span>
              {PRICE_BANDS.map((band) => (
                <button key={band.id} type="button" className={`shop-chip${priceBand === band.id ? " is-active" : ""}`} aria-pressed={priceBand === band.id} onClick={() => setPriceBand(band.id)}>
                  {band.label}
                </button>
              ))}
            </div>
            <div className="shop-filter-row" role="group" aria-label="Trier les pièces">
              <span className="shop-filter-label">Trier</span>
              {SORTS.map((option) => (
                <button key={option.id} type="button" className={`shop-chip${sort === option.id ? " is-active" : ""}`} aria-pressed={sort === option.id} onClick={() => setSort(option.id)}>
                  {option.label}
                </button>
              ))}
            </div>
            <div className="shop-filter-row" role="group" aria-label="Filtrer par famille de couleurs">
              <span className="shop-filter-label">Couleur</span>
              {FAMILIES.map((name) => (
                <button key={name} type="button" className={`shop-chip${family === name ? " is-active" : ""}`} aria-pressed={family === name} onClick={() => setFamily(name)}>
                  {name}
                </button>
              ))}
            </div>
          </div>

          {products.length === 0 ? (
            <p className="shop-empty">Aucune pièce ne correspond à ce mélange — reviens voir la collection complète.</p>
          ) : (
            <div className="shop-grid">
              {products.map((product) => (
                <Link className="shop-card" href={`/boutique/${product.id}`} key={product.id}>
                  <span className="shop-card-media">
                    <Image src={product.images[0]} alt={product.name} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" quality={90} />
                  </span>
                  <h3>{product.name}</h3>
                  <span className="shop-card-price">{product.price} €</span>
                  <span className="shop-card-cta">Voir la pièce ↗</span>
                </Link>
              ))}
            </div>
          )}
        </section>

        <footer className="page-footer">
          <span>Freebies · Paris · 2026</span>
          <span>Boutique maquette · prix indicatifs, retours acceptés 30 jours</span>
        </footer>
      </main>
    </div>
  );
}