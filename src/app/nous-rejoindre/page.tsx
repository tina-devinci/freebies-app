import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { JoinEventForm } from "@/components/JoinEventForm";

export default function JoinPage() {
  return (
    <div className="theme-join">
      <main className="editorial-shell">
      <SiteHeader active="join" pinkLogo />
      <section className="join-page">
        <span className="section-index">FREEBIES · PARIS</span>
        <h1>Tu organises quelque chose de gratuit ?</h1>
        <p>Fais découvrir ton pop-up, ton drop ou ton événement à la communauté Freebies.</p>
        <JoinEventForm />
        <a className="join-instagram" href="https://www.instagram.com/freebies.paris?bqrl=MXdoNG44eGR4bzY4cQ==" target="_blank" rel="noreferrer">Écris-nous sur Instagram <span aria-hidden="true">↗</span></a>
        <Link className="join-back-link" href="/">Retour aux événements du mois</Link>
      </section>
      <footer className="page-footer">
        <span>Freebies · Paris · 2026</span>
        <span>Maquette · événements à confirmer</span>
      </footer>
      </main>
    </div>
  );
}
