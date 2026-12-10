"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "./SiteHeader";
import type { ShopProduct } from "@/data/shop";
import { merchAccess } from "@/data/shop";
import { ShopLocked } from "./ShopLocked";
import { toggleFavorite, useFreebiesStore } from "@/lib/store";

// petite pile quotidienne déterministe : la même journée affiche le même stock
function dayStock(id: string) {
  const day = new Date().toISOString().slice(0, 10);
  const seed = [...`${id}-${day}`].reduce((total, char) => total + char.charCodeAt(0), 0);
  return 5 + (seed % 21);
}

export function ShopProductPage({ product }: { product: ShopProduct }) {
  const [shot, setShot] = useState(0);
  const { favs, pseudo } = useFreebiesStore();
  const isFav = favs.includes(product.id);
  const colorLinkedToShots = product.images.length === product.colors.length && product.images.length > 1;
  const sheet = product.sheet;
  // une seule image = une planche grille : chaque coloris est découpé dans sa case
  const cellMode = Boolean(sheet) && product.images.length === 1;
  const linked = colorLinkedToShots || cellMode;

  if (!merchAccess(pseudo)) return <ShopLocked />;

  return (
    <div className="theme-home">
      <main className="editorial-shell">
        <SiteHeader active="shop" />

        <Link className="shop-back" href="/boutique">← La boutique</Link>

        <section className="shop-product" aria-labelledby="shop-product-title">
          <div>
            <div
              className="shop-gallery-main"
              role="img"
              aria-label={cellMode ? `${product.name} — coloris ${product.colors[shot].name}` : undefined}
            >
              {cellMode && sheet ? (
                <span className="shop-sheet-crop" aria-hidden="true">
                  <Image
                    src={product.images[0]}
                    alt=""
                    width={1536}
                    height={1024}
                    sizes="(max-width: 850px) 100vw, 55vw"
                    quality={90}
                    style={{
                      position: "absolute",
                      width: `${sheet.cols * 100}%`,
                      height: `${sheet.rows * 100}%`,
                      left: `${-(shot % sheet.cols) * 100}%`,
                      top: `${-Math.floor(shot / sheet.cols) * 100}%`,
                    }}
                  />
                </span>
              ) : (
                <Image src={product.images[shot]} alt={`${product.name} — vue ${shot + 1}`} fill sizes="(max-width: 850px) 100vw, 55vw" quality={90} />
              )}
            </div>
            {!cellMode && product.images.length > 1 && (
              <div className="shop-thumbs" role="group" aria-label="Choisir une vue du produit">
                {product.images.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    className={`shop-thumb${index === shot ? " is-active" : ""}`}
                    aria-label={`Vue ${index + 1} de ${product.name}`}
                    aria-pressed={index === shot}
                    onClick={() => setShot(index)}
                  >
                    <Image src={src} alt="" fill sizes="64px" quality={75} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="shop-info">
            <span className="section-index">La boutique · merch Freebies</span>
            <h1 id="shop-product-title">{product.name}</h1>
            <div className="shop-price-row">
              <p className="shop-price">{product.price} €</p>
              <button
                type="button"
                className={`shop-fav-pill${isFav ? " is-on" : ""}`}
                aria-pressed={isFav}
                onClick={() => toggleFavorite(product.id)}
              >
                <Heart size={15} fill={isFav ? "currentColor" : "none"} aria-hidden="true" />
                {isFav ? "Dans tes favoris" : "Sauvegarder en favori"}
              </button>
            </div>
            <p className="shop-description">{product.description}</p>

            <div className="shop-colors-block">
              <p className="shop-colors-label">Coloris</p>
              <div className="shop-colors">
                {product.colors.map((color, index) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`shop-color-dot${index === shot && linked ? " is-active" : ""}`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={`Coloris ${color.name}`}
                    onClick={() => { if (linked) setShot(index); }}
                  />
                ))}
              </div>
              <p className="shop-note">{linked ? "Clique un coloris pour voir la pièce correspondante." : `${product.colors.length} coloris déclenchés sur le visuel.`}</p>
            </div>

            <ul className="shop-details">
              {product.details.map((line) => <li key={line}>{line}</li>)}
            </ul>

            <div className="shop-stand-note" role="note">
              <strong>{dayStock(product.id)} pièces du jour</strong>
              <span>Disponibles exclusivement sur le stand Freebies — premier arrivé, premier servi. Retours acceptés 30 jours avec le ticket.</span>
            </div>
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