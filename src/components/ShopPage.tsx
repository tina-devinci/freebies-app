"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteHeader } from "./SiteHeader";
import { AMBASSADOR_BANNER, SHOP_PRODUCTS, merchAccess } from "@/data/shop";
import { ShopLocked } from "./ShopLocked";
import { toggleFavorite, useFreebiesStore } from "@/lib/store";

const PRICE_BANDS = [
  { id: "all", label: "Tout" },
  { id: "under15", label: "− de 15 €" },
  { id: "15-25", label: "15 à 25 €" },
  { id: "over25", label: "+ de 25 €" },
] as const;

const SORTS = [
  { id: "recent", label: "Récents" },
  { id: "price-asc", label: "Moins cher" },
  { id: "price-desc", label: "Plus cher" },
] as const;

const FAMILIES = ["Tout", "Neutres", "Bleus", "Roses", "Rouges", "Noirs"] as const;

type PriceBand = (typeof PRICE_BANDS)[number]["id"];
type SortMode = (typeof SORTS)[number]["id"];

export function ShopPage() {
  const [priceBand, setPriceBand] = useState<PriceBand>("all");
  const [sort, setSort] = useState<SortMode>("recent");
  const [family, setFamily] = useState<(typeof FAMILIES)[number]>("Tout");
  const [onlyFavs, setOnlyFavs] = useState(false);
  const { favs, pseudo } = useFreebiesStore();

  const products = useMemo(() => {
    const filtered = SHOP_PRODUCTS.filter((product) => {
      if (onlyFavs && !favs.includes(product.id)) return false;
      if (priceBand === "under15" && product.price >= 15) return false;
      if (priceBand === "15-25" && (product.price < 15 || product.price > 25)) return false;
      if (priceBand === "over25" && product.price <= 25) return false;
      if (family !== "Tout" && !product.families.includes(family)) return false;
      return true;
    });
    if (sort === "price-asc") return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered; // ordre du tableau = nouveauté récente d'abord
  }, [priceBand, sort, family, onlyFavs, favs]);

  if (!merchAccess(pseudo)) return <ShopLocked />;

  return (
    <div className="theme-home">
      <main className="editorial-shell">
        <SiteHeader active="shop" />


        <section aria-labelledby="shop-grid-title">
          <div className="section-heading shop-heading">
            <div><span className="section-index">Merch</span><h2 id="shop-grid-title">Le merch Freebies</h2></div>
            <p>À retirer sur le stand · retrait pop-up gratuit</p>
          </div>

          <div className="shop-toolbar" role="group" aria-label="Filtrer et trier le merch">
            <span className="shop-tool-group">
              <span className="shop-tool-label">Prix</span>
              {PRICE_BANDS.map((band) => (
                <button key={band.id} type="button" className={`shop-chip${priceBand === band.id ? " is-active" : ""}`} aria-pressed={priceBand === band.id} onClick={() => setPriceBand(band.id)}>
                  {band.label}
                </button>
              ))}
            </span>
            <span className="shop-tool-sep" aria-hidden="true" />
            <span className="shop-tool-group">
              <span className="shop-tool-label">Couleur</span>
              {FAMILIES.map((name) => (
                <button key={name} type="button" className={`shop-chip${family === name ? " is-active" : ""}`} aria-pressed={family === name} onClick={() => setFamily(name)}>
                  {name}
                </button>
              ))}
            </span>
            <span className="shop-tool-sep" aria-hidden="true" />
            <span className="shop-tool-group">
              <span className="shop-tool-label">Tri</span>
              {SORTS.map((option) => (
                <button key={option.id} type="button" className={`shop-chip${sort === option.id ? " is-active" : ""}`} aria-pressed={sort === option.id} onClick={() => setSort(option.id)}>
                  {option.label}
                </button>
              ))}
            </span>
            <span className="shop-tool-sep" aria-hidden="true" />
            <button type="button" className={`shop-chip shop-chip-fav${onlyFavs ? " is-active" : ""}`} aria-pressed={onlyFavs} onClick={() => setOnlyFavs((value) => !value)}>
              <Heart size={12} fill={onlyFavs ? "currentColor" : "none"} aria-hidden="true" /> Favoris ({favs.length})
            </button>
          </div>

          {products.length === 0 ? (
            <p className="shop-empty">Aucune pièce ne correspond — désactive les filtres, ou clique un ♥ pour sauvegarder tes coups de cœur.</p>
          ) : (
            <div className="shop-grid">
              {products.map((product) => {
                const isFav = favs.includes(product.id);
                return (
                  <article className="shop-card" key={product.id}>
                    <Link className="shop-card-link" href={`/boutique/${product.id}`}>
                      <span className="shop-card-media">
                        <Image src={product.images[0]} alt={product.name} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" quality={90} />
                      </span>
                      <span className="shop-card-head">
                        <h3>{product.name}</h3>
                        <strong className="shop-card-price">{product.price} €</strong>
                      </span>
                      <span className="shop-card-fams">{product.families.join(" · ")}</span>
                    </Link>
                    <button
                      type="button"
                      className={`shop-fav${isFav ? " is-on" : ""}`}
                      aria-pressed={isFav}
                      aria-label={isFav ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
                      title={isFav ? "Retirer des favoris" : "Sauvegarder en favori"}
                      onClick={() => toggleFavorite(product.id)}
                    >
                      <Heart size={17} fill={isFav ? "currentColor" : "none"} aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className="shop-pr-section" aria-labelledby="shop-pr-title">
          <div className="shop-pr-heading">
            <span>PR · Ambassadeurs</span>
            <h2 id="shop-pr-title">Devient ambassadeur·rice,</h2>
          </div>
          <div className="shop-pr-card">
            <div className="shop-pr-copy">
              <span className="shop-pr-kicker">{AMBASSADOR_BANNER.kicker}</span>
              <h3>{AMBASSADOR_BANNER.title}</h3>
              <p>{AMBASSADOR_BANNER.text}</p>
              <div className="shop-pr-gifts" aria-label="Le kit comprend">
                {AMBASSADOR_BANNER.gifts.map((gift) => <span key={gift}>{gift}</span>)}
              </div>
              <div className="shop-pr-action-row">
                <a className="shop-pr-apply" href={AMBASSADOR_BANNER.ctaHref} target="_blank" rel="noreferrer">
                  {AMBASSADOR_BANNER.ctaLabel} <span aria-hidden="true">↗</span>
                </a>
                <span className="shop-pr-note">{AMBASSADOR_BANNER.note}</span>
              </div>
            </div>
            <div className="shop-pr-art">
              <div className="shop-pr-image">
                <Image src={AMBASSADOR_BANNER.image} alt="Kit PR Freebies offert : sweat, casquette, gourde, snacks et surprises" fill sizes="(max-width: 600px) 78vw, 300px" quality={90} />
              </div>
              <span className="shop-pr-free-badge">100%<br />GRATUIT</span>
            </div>
          </div>
        </section>

        <footer className="page-footer">
          <span>Freebies · Paris · 2026</span>
          <span>Merch maquette · pièces du jour, retours acceptés 30 jours</span>
        </footer>
      </main>
    </div>
  );
}
