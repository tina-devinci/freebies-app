"use client";

import Link from "next/link";
import { Menu, UserRound, X } from "lucide-react";
import { useState } from "react";

export type ActiveNavPage = "home" | "upcoming" | "join" | "account";

interface SiteHeaderProps {
  active: ActiveNavPage;
  pinkLogo?: boolean;
  topRightText?: string;
}

const NAV_ITEMS: { label: string; href: string; id: ActiveNavPage }[] = [
  { label: "Ce mois-ci", href: "/", id: "home" },
  { label: "À venir", href: "/a-venir", id: "upcoming" },
  { label: "Nous rejoindre", href: "/nous-rejoindre", id: "join" },
];

export function SiteHeader({ active, pinkLogo = false, topRightText }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="topline">
        <p>Tout ce qui est gratuit, autour de toi</p>
        <div className="topline-right">
          {topRightText ? <span>{topRightText}</span> : (
            <a href="https://www.instagram.com/freebies.paris/" target="_blank" rel="noreferrer">
              @freebies.paris
            </a>
          )}
          <Link
            className={`account-icon-link${active === "account" ? " is-active" : ""}`}
            href="/mon-compte"
            aria-label="Mon compte"
            aria-current={active === "account" ? "page" : undefined}
            title="Mon compte"
          >
            <UserRound aria-hidden="true" strokeWidth={1.8} />
          </Link>
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </header>

      <section className="masthead" aria-label="Freebies Paris">
        <Link href="/" className={`masthead-link${pinkLogo ? " masthead-link--pink" : ""}`} aria-label="Freebies, accueil">
          {active === "home" ? <h1>FREEBIES</h1> : <span>FREEBIES</span>}
        </Link>
      </section>

      <nav
        id="main-navigation"
        className={`main-nav${active === "account" ? " main-nav--account" : ""}${menuOpen ? " is-open" : ""}`}
        aria-label="Navigation principale"
      >
        {[...NAV_ITEMS, ...(active === "account" ? [{ label: "Mon compte", href: "/mon-compte", id: "account" as const }] : [])].map((item) => (
          <Link
            key={item.id}
            href={item.href}
            aria-current={active === item.id ? "page" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
