"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { CATEGORY_COLORS } from "@/data/events";
import { ACCOUNT_ALERTS, ACCOUNT_TICKETS, RECOVERED_FREEBIES } from "@/data/account";

const DISPLAY_COUNT = 2;

function GumMachine({ cancelledIds }: { cancelledIds: Set<string> }) {
  const activeTickets = ACCOUNT_TICKETS.filter((ticket) => !cancelledIds.has(ticket.id));
  const balls = [
    ...activeTickets.map((ticket) => ({ id: ticket.id, cat: ticket.cat })),
    ...RECOVERED_FREEBIES.map((freebie) => ({ id: freebie.id, cat: freebie.cat })),
  ];

  return (
    <figure className="account-machine-figure">
      <div className="gum-machine" role="img" aria-label={`Machine à freebies contenant ${balls.length} boules`}>
        <div className="gum-machine-cap" />
        <div className="gum-machine-globe">
          <span className="gum-machine-glass-shine" />
          <div className="gum-machine-balls">
            {balls.map((ball, index) => (
              <span
                className="gum-ball"
                key={`${ball.id}-${index}`}
                style={{ backgroundColor: CATEGORY_COLORS[ball.cat], "--ball-index": index } as CSSProperties}
              />
            ))}
          </div>
        </div>
        <div className="gum-machine-neck" />
        <div className="gum-machine-base">
          <span className="gum-machine-coin"><i /></span>
          <span className="gum-machine-hatch" />
        </div>
        <div className="gum-machine-foot" />
      </div>
      <figcaption>
        <strong>Ta machine à freebies</strong>
        <span>1 boule = 1 freebie détaché ou récupéré</span>
      </figcaption>
    </figure>
  );
}

export function AccountPage() {
  const [cancelledIds, setCancelledIds] = useState<Set<string>>(() => new Set());
  const [showAll, setShowAll] = useState(false);
  const tickets = useMemo(() => [...ACCOUNT_TICKETS].sort((a, b) => a.date.localeCompare(b.date)), []);
  const visibleTickets = showAll ? tickets : tickets.slice(0, DISPLAY_COUNT);
  const activeCount = ACCOUNT_TICKETS.length - cancelledIds.size;

  // Integration point for a future cancellation endpoint.
  const cancelTicket = (id: string) => {
    setCancelledIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="theme-home account-theme">
      <main className="editorial-shell">
        <SiteHeader active="account" topRightText="Connectée : léa@mail.fr" />

        <section className="account-overview" aria-labelledby="account-title">
          <GumMachine cancelledIds={cancelledIds} />
          <div className="account-overview-copy">
            <span className="section-index">Mon compte</span>
            <h1 id="account-title">Tous tes tickets, dans l’ordre</h1>
            <p className="account-lede">Retrouve tes réservations à venir, tes alertes et les freebies déjà récupérés.</p>
            <div className="account-stats" aria-label="Résumé du compte">
              <div><strong>{activeCount}</strong><span>À venir</span></div>
              <div><strong>{ACCOUNT_ALERTS.length}</strong><span>Alertes</span></div>
              <div><strong>{RECOVERED_FREEBIES.length}</strong><span>Récupérés</span></div>
            </div>
            <p className="account-preference">Ta catégorie préférée : <strong>Merch</strong> <span>·</span> Ton quartier : <strong>Paris 9e</strong></p>
          </div>
        </section>

        <section className="account-section" aria-labelledby="tickets-title">
          <div className="account-section-heading">
            <h2 id="tickets-title">Mes tickets à venir</h2>
            <p>Classés du plus proche au plus lointain</p>
          </div>
          <div className="account-ticket-list">
            {visibleTickets.map((ticket, index) => {
              const cancelled = cancelledIds.has(ticket.id);
              return (
                <article className={`account-ticket-row${cancelled ? " is-cancelled" : ""}`} key={ticket.id}>
                  <div className="account-date" style={{ backgroundColor: CATEGORY_COLORS[ticket.cat] }} aria-label={`${ticket.dow} ${ticket.day} ${ticket.month}`}>
                    <span>{ticket.dow}</span><strong>{ticket.day}</strong><span>{ticket.month}</span>
                  </div>
                  <div className="account-event-photo">
                    <Image src={ticket.image} alt={ticket.alt} fill sizes="(max-width: 700px) 100vw, 170px" quality={90} />
                  </div>
                  <div className="account-event-info">
                    <span className={`account-countdown${cancelled ? " is-cancelled" : ""}`}>{cancelled ? "Annulé · place libérée" : ticket.countdown}</span>
                    <h3>{ticket.title}</h3>
                    <p className="account-offer">{ticket.offer}</p>
                    <p className="account-event-details"><span>Quand : {ticket.hours}</span><span>Où : {ticket.where}</span><span>Attente : {ticket.wait}</span></p>
                  </div>
                  <div className={`account-stub${cancelled ? " is-cancelled" : ""}`} style={{ "--ticket-color": CATEGORY_COLORS[ticket.cat], "--stub-angle": `${(index % 4) * 3 - 5}deg` } as CSSProperties} aria-label={`Ticket ${ticket.code}${cancelled ? ", annulé" : ", gardé"}`}>
                    <span>ADMIT ONE</span><strong>{ticket.code}</strong><b>{cancelled ? "Annulé" : "Gardé ✓"}</b>
                  </div>
                  <div className="account-row-actions">
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ticket.where)}`} target="_blank" rel="noreferrer">Itinéraire</a>
                    <button type="button" className={cancelled ? "account-resume" : ""} onClick={() => cancelTicket(ticket.id)}>{cancelled ? "Reprendre" : "Annuler"}</button>
                  </div>
                </article>
              );
            })}
          </div>
          {tickets.length > DISPLAY_COUNT && (
            <button type="button" className="account-show-more" aria-expanded={showAll} onClick={() => setShowAll((value) => !value)}>
              {showAll ? "Réduire ↑" : `Tout voir (${tickets.length - DISPLAY_COUNT} autres tickets) ↓`}
            </button>
          )}
        </section>

        <section className="account-section" aria-labelledby="alerts-title">
          <div className="account-section-heading">
            <h2 id="alerts-title">Mes alertes</h2>
            <Link href="/a-venir">Voir tous les événements à venir <span aria-hidden="true">→</span></Link>
          </div>
          <div className="account-alert-grid">
            {ACCOUNT_ALERTS.map((alert) => (
              <article className="account-alert-card" key={alert.id}>
                <div className="account-alert-date" style={{ backgroundColor: CATEGORY_COLORS[alert.cat] }}><span>{alert.dow}</span><strong>{alert.day}</strong><span>{alert.month}</span></div>
                <div><span className="category-badge" style={{ backgroundColor: CATEGORY_COLORS[alert.cat] }}>{alert.cat}</span><h3>{alert.title}</h3><p>Tickets dès le {alert.opens} · <strong>Alerte activée ✓</strong></p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="account-section account-recovered" aria-labelledby="recovered-title">
          <div className="account-section-heading">
            <h2 id="recovered-title">Déjà récupérés</h2>
            <p>Ta collection de talons</p>
          </div>
          <div className="recovered-grid">
            {RECOVERED_FREEBIES.map((freebie) => (
              <article className="recovered-card" key={freebie.id}>
                <div className="recovered-photo"><Image src={freebie.image} alt={freebie.alt} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw" quality={90} /><span>Récupéré</span></div>
                <div className="recovered-copy"><span className="recovered-date">{freebie.dow} {freebie.day} {freebie.month} · {freebie.cat}</span><h3>{freebie.title}</h3><p>{freebie.offer}</p></div>
              </article>
            ))}
          </div>
        </section>

        <footer className="page-footer">
          <span>Freebies · Paris · 2026</span>
          <span>Maquette · compte et événements fictifs, photos d’illustration</span>
        </footer>
      </main>
    </div>
  );
}
