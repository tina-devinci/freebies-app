import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function JoinPage() {
  return (
    <main className="editorial-shell">
      <SiteHeader active="join" size="compact" />
      <section className="join-page">
        <span className="section-index">FREEBIES · PARIS</span>
        <h1>Tu organises quelque chose de gratuit ?</h1>
        <p>Fais découvrir ton pop-up, ton drop ou ton événement à la communauté Freebies.</p>
        <a href="https://www.instagram.com/freebies.paris/" target="_blank" rel="noreferrer">Écris-nous sur Instagram <span aria-hidden="true">↗</span></a>
        <Link href="/">Retour aux événements du mois</Link>
      </section>
      <footer className="page-footer">
        <span>Freebies · Paris · 2026</span>
        <span>Maquette · événements à confirmer</span>
      </footer>
    </main>
  );
}
