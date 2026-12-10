"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SiteHeader } from "./SiteHeader";
import type { ShopProduct } from "@/data/shop";

export function ShopProductPage({ product }: { product: ShopProduct }) {
  const [shot, setShot] = useState(0);
  const colorLinkedToShots = product.images.length === product.colors.length && product.images.length > 1;

  return (
    <div className="theme-home">
      <main className="editorial-shell">
        <SiteHeader active="shop" />

        <Link className="shop-back" href="/boutique">← La boutique</Link>

        <section className="shop-product" aria-labelledby="shop-product-title">
          <div>
            <div className="shop-gallery-main">
              <Image src={product.images[shot]} alt={`${product.name} — vue ${shot + 1}`} fill sizes="(max-width: 850px) 100vw, 55vw" quality={90} />
            </div>
            {product.images.length > 1 && (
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
            <p className="shop-price">{product.price} €</p>
            <p className="shop-description">{product.description}</p>

            <div className="shop-colors-block">
              <p className="shop-colors-label">Coloris</p>
              <div className="shop-colors">
                {product.colors.map((color, index) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`shop-color-dot${index === shot && colorLinkedToShots ? " is-active" : ""}`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={`Coloris ${color.name}`}
                    onClick={() => { if (colorLinkedToShots) setShot(index); }}
                  />
                ))}
              </div>
              <p className="shop-note">{colorLinkedToShots ? "Clique un coloris pour voir la pièce correspondante." : `${product.colors.length} coloris déclenchés sur le visuel.`}</p>
            </div>

            <ul className="shop-details">
              {product.details.map((line) => <li key={line}>{line}</li>)}
            </ul>

            <div className="shop-cta-row">
              <a className="shop-btn" href="https://www.instagram.com/freebies.paris/" target="_blank" rel="noreferrer">
                Commander via Instagram <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="shop-note">Retrait gratuit lors des pop-ups ou expédition sous 5 jours · retours acceptés 30 jours.</p>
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