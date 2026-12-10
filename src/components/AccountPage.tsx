"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { PseudoForm } from "@/components/PseudoForm";
import { CATEGORY_COLORS } from "@/data/events";
import { removeTicket, savePseudo, useFreebiesStore, type TicketSnapshot } from "@/lib/store";
import { partsFromISO } from "@/lib/dates";

const DISPLAY_COUNT = 2;

const DOW_INDEX: Record<string, number> = {
  lundi: 1, mardi: 2, mercredi: 3, jeudi: 4, vendredi: 5, samedi: 6, dimanche: 0,
};
const DOW_SHORT = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
const DOW_LONG = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const MONTH_LABELS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const MONTH_PREFIXES: Array<[string, number]> = [
  ["janv", 0], ["févr", 1], ["mars", 2], ["avr", 3], ["mai", 4], ["juin", 5],
  ["juil", 6], ["août", 7], ["sept", 8], ["oct", 9], ["nov", 10], ["déc", 11],
];

// Some events only carry a weekday in `when` ("Mercredi · 10h-19h"): rebuild a
// concrete date from the next occurrence of that weekday so every ticket row
// gets a date chip, a countdown and a stable sort order.
function parseWhen(when: string) {
  const [datePartRaw, timePartRaw] = when.split("·");
  const datePart = datePartRaw?.trim() ?? "";
  const hours = timePartRaw?.trim() ?? "";
  let date: Date | null = null;

  const headWord = datePart.toLowerCase();
  if (headWord.startsWith("aujourd") || headWord.startsWith("demain")) {
    date = new Date();
    date.setHours(0, 0, 0, 0);
    if (headWord.startsWith("demain")) date.setDate(date.getDate() + 1);
  }

  const full = datePart.match(/^([A-Za-zéû]+)\s+(\d{1,2})(?:er)?\s*\.?\s*([A-Za-zéû]+)\.?/i);
  if (full) {
    const monthIndex = MONTH_PREFIXES.find(([prefix]) => full[3].toLowerCase().startsWith(prefix))?.[1];
    if (monthIndex !== undefined) {
      // Dataset era: October–December belong to 2026, the following months to 2027.
      const year = monthIndex >= 9 ? 2026 : 2027;
      date = new Date(year, monthIndex, Number(full[2]));
    }
  } else {
    const dowIndex = DOW_INDEX[datePart.match(/^([A-Za-zéû]+)/)?.[1]?.toLowerCase() ?? ""];
    if (dowIndex !== undefined) {
      const base = new Date();
      base.setHours(0, 0, 0, 0);
      date = new Date(base);
      date.setDate(base.getDate() + ((dowIndex - base.getDay() + 7) % 7));
    }
  }

  const shown = date ?? new Date();
  const day = shown.getDate();
  const month = MONTH_LABELS[shown.getMonth()];
  return {
    date,
    dow: DOW_SHORT[shown.getDay()],
    day: String(day),
    month: month.charAt(0).toUpperCase() + month.slice(1),
    hours,
    quand: `${DOW_LONG[shown.getDay()]} ${day} ${month} · ${hours}`,
  };
}

function countdownLabel(date: Date | null) {
  if (!date) return "";
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((date.getTime() - today.getTime()) / 86_400_000);
  if (days === 0) return "Aujourd’hui";
  if (days === 1) return "Dans 1 jour";
  if (days > 1) return `Dans ${days} jours`;
  return "Passé";
}

function GumMachine({ tickets }: { tickets: TicketSnapshot[] }) {
  return (
    <figure className="account-machine-figure">
      <div className="gum-machine" role="img" aria-label={`Machine à freebies contenant ${tickets.length} boules`}>
        <div className="gum-machine-cap" />
        <div className="gum-machine-globe">
          <span className="gum-machine-glass-shine" />
          <div className="gum-machine-balls">
            {tickets.map((ticket, index) => (
              <span
                className="gum-ball"
                key={`${ticket.id}-${index}`}
                style={{ backgroundColor: CATEGORY_COLORS[ticket.cat], "--ball-index": index } as CSSProperties}
              />
            ))}
          </div>
        </div>
        <div className="gum-machine-neck" />
        <div className="gum-machine-base">
          <div className="gum-machine-coin"><i /></div>
          <div className="gum-machine-hatch" />
        </div>
        <div className="gum-machine-foot" />
      </div>
      <figcaption>
        <strong>Ta machine à freebies</strong>
        <span>1 boule = 1 événement à venir</span>
      </figcaption>
    </figure>
  );
}

export function AccountPage() {
  const [showAll, setShowAll] = useState(false);
  const [editingPseudo, setEditingPseudo] = useState(false);
  const { pseudo, tickets, alerts } = useFreebiesStore();

  const rows = useMemo(
    () => tickets
      .map((ticket) => {
        const parts = ticket.dateISO ? partsFromISO(ticket.dateISO, ticket.when) : parseWhen(ticket.when);
        return { ...ticket, parts, countdown: countdownLabel(parts.date) };
      })
      .sort((first, second) => (first.parts.date?.getTime() ?? first.savedAt) - (second.parts.date?.getTime() ?? second.savedAt)),
    [tickets],
  );
  const visibleTickets = showAll ? rows : rows.slice(0, DISPLAY_COUNT);
  const topCategory = useMemo(() => {
    if (!rows.length) return null;
    const counts = new Map<string, number>();
    rows.forEach((row) => counts.set(row.cat, (counts.get(row.cat) ?? 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1])[0][0];
  }, [rows]);

  return (
    <div className="theme-home account-theme">
      <main className="editorial-shell">
        <SiteHeader active="account" topRightText={pseudo ? `Connecté·e : ${pseudo}` : "Compte visiteur"} />

        <section className="account-overview" aria-labelledby="account-title">
          <GumMachine tickets={tickets} />
          <div className="account-overview-copy">
            <span className="section-index">Mon compte</span>
            <h1 id="account-title">{pseudo ? `Salut ${pseudo}, tous tes tickets` : "Tous tes tickets, dans l’ordre"}</h1>
            <p className="account-lede">Retrouve tes réservations à venir et tes alertes. Tout est enregistré sur cet appareil, rien n’est partagé.</p>
            <div className="account-stats" aria-label="Résumé du compte">
              <div><strong>{tickets.length}</strong><span>À venir</span></div>
              <div><strong>{alerts.length}</strong><span>Alertes</span></div>
              <div><strong>0</strong><span>Récupérés</span></div>
            </div>
            <p className="account-preference">
              Ta catégorie préférée : <strong>{topCategory ?? "—"}</strong>
              {!pseudo && <><span>·</span> Mode visiteur : entre ton nom pour rattacher tes tickets</>}
            </p>
            {pseudo && !editingPseudo && (
              <button type="button" className="account-pseudo-toggle" onClick={() => setEditingPseudo(true)}>
                Changer de nom
              </button>
            )}
            {(!pseudo || editingPseudo) && (
              <div className="account-pseudo-block">
                {pseudo && editingPseudo && (
                  <p className="pseudo-note">Tes tickets, alertes et favoris sont rattachés à ce nom : il suffit de l’enregistrer pour qu’ils suivent.</p>
                )}
                <PseudoForm
                  initial={pseudo ?? ""}
                  submitLabel={pseudo ? "Valider le nouveau nom" : "C’est parti"}
                  onCancel={pseudo && editingPseudo ? () => setEditingPseudo(false) : undefined}
                  onSubmit={(value) => { savePseudo(value); setEditingPseudo(false); }}
                />
              </div>
            )}
          </div>
        </section>

        <section className="account-section" aria-labelledby="tickets-title">
          <div className="account-section-heading">
            <h2 id="tickets-title">Mes tickets à venir</h2>
            <p>Classés du plus proche au plus lointain</p>
          </div>
          {rows.length === 0 ? (
            <p className="account-empty">Aucun ticket pour l’instant. Détache ton premier ticket sur <Link href="/">la page d’accueil</Link>.</p>
          ) : (
            <div className="account-ticket-list">
              {visibleTickets.map((ticket, index) => (
                <article className="account-ticket-row" key={ticket.id}>
                  <div className="account-date" style={{ backgroundColor: CATEGORY_COLORS[ticket.cat] }} aria-label={`${ticket.parts.dow} ${ticket.parts.day} ${ticket.parts.month}`}>
                    <span>{ticket.parts.dow}</span><strong>{ticket.parts.day}</strong><span>{ticket.parts.month}</span>
                  </div>
                  <div className="account-event-photo">
                    {ticket.img
                      ? <Image src={ticket.img} alt={ticket.alt} fill sizes="(max-width: 700px) 100vw, 170px" quality={90} />
                      : <span style={{ backgroundColor: CATEGORY_COLORS[ticket.cat] }} />}
                  </div>
                  <div className="account-event-info">
                    <span className="account-countdown">{ticket.countdown}</span>
                    <h3>{ticket.title}</h3>
                    <p className="account-offer">{ticket.what}</p>
                    <p className="account-event-details"><span>Quand : {ticket.parts.quand}</span><span>Où : {ticket.where}</span><span>Attente : ~{ticket.wait} min</span></p>
                  </div>
                  <div className="account-stub" style={{ "--ticket-color": CATEGORY_COLORS[ticket.cat], "--stub-angle": `${(index % 4) * 3 - 5}deg` } as CSSProperties} aria-label={`Ticket ${ticket.code}, gardé`}>
                    <span>ADMIT ONE</span><strong>{ticket.code}</strong><b>Gardé ✓</b>
                  </div>
                  <div className="account-row-actions">
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ticket.where)}`} target="_blank" rel="noreferrer">Itinéraire</a>
                    <button type="button" onClick={() => removeTicket(ticket.id)}>Annuler</button>
                  </div>
                </article>
              ))}
            </div>
          )}
          {rows.length > DISPLAY_COUNT && (
            <button type="button" className="account-show-more" aria-expanded={showAll} onClick={() => setShowAll((value) => !value)}>
              {showAll ? "Réduire ↑" : `Tout voir (${rows.length - DISPLAY_COUNT} autres tickets) ↓`}
            </button>
          )}
        </section>

        <section className="account-section" aria-labelledby="alerts-title">
          <div className="account-section-heading">
            <h2 id="alerts-title">Mes alertes</h2>
            <Link href="/a-venir">Voir tous les événements à venir <span aria-hidden="true">→</span></Link>
          </div>
          {alerts.length === 0 ? (
            <p className="account-empty">Aucune alerte activée. Pose une oreille sur la page <Link href="/a-venir">À venir</Link>.</p>
          ) : (
            <div className="account-alert-grid">
              {alerts.map((alert) => (
                <article className="account-alert-card" key={alert.id}>
                  <div className="account-alert-date" style={{ backgroundColor: CATEGORY_COLORS[alert.cat] }}><span>{alert.dow}</span><strong>{alert.day}</strong><span>{alert.month}</span></div>
                  <div><span className="category-badge" style={{ backgroundColor: CATEGORY_COLORS[alert.cat] }}>{alert.cat}</span><h3>{alert.title}</h3><p>Tickets dès le {alert.opens} · <strong>Alerte activée ✓</strong></p></div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="account-section account-recovered" aria-labelledby="recovered-title">
          <div className="account-section-heading">
            <h2 id="recovered-title">Déjà récupérés</h2>
            <p>Ta collection de talons</p>
          </div>
          <p className="account-empty">Aucun talon récupéré pour l’instant — tes freebies détachés apparaîtront ici une fois récupérés.</p>
        </section>

        <footer className="page-footer">
          <span>Freebies · Paris · 2026</span>
          <span>Maquette · données de compte enregistrées sur cet appareil</span>
        </footer>
      </main>
    </div>
  );
}