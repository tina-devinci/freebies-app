"use client";

import Link from "next/link";
import { Menu, UserRound, X } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { merchAccess } from "@/data/shop";
import { useFreebiesStore } from "@/lib/store";

export type ActiveNavPage = "home" | "upcoming" | "join" | "shop" | "account";

interface SiteHeaderProps {
  active?: ActiveNavPage;
  pinkLogo?: boolean;
  topRightText?: string;
}

const NAV_ITEMS: { label: string; href: string; id: ActiveNavPage }[] = [
  { label: "Ce mois-ci", href: "/", id: "home" },
  { label: "À venir", href: "/a-venir", id: "upcoming" },
  { label: "Merch", href: "/boutique", id: "shop" },
  { label: "Nous rejoindre", href: "/nous-rejoindre", id: "join" },
];

export function SiteHeader({ active, pinkLogo = false, topRightText }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pseudo } = useFreebiesStore();
  const navItems = [
    ...NAV_ITEMS.filter((item) => item.id !== "shop" || merchAccess(pseudo)),
    ...(active === "account" ? [{ label: "Mon compte", href: "/mon-compte", id: "account" as const }] : []),
  ];

  return (
    <>
      <header className="topline">
        <p>Tout ce qui est gratuit, autour de toi</p>
        <div className="topline-right">
          {topRightText ? <span>{topRightText}</span> : (
            <a className="insta-link" href="https://www.instagram.com/freebies.paris/" target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.1" cy="6.9" r="1.15" fill="currentColor" stroke="none" />
              </svg>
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
            <span className="account-icon-label">Mon compte</span>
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
        style={{ "--nav-count": navItems.length } as CSSProperties}
      >
        {navItems.map((item) => (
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
