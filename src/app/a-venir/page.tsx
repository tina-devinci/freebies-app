"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORY_COLORS, CATEGORIES, type EventFilter } from "@/data/events";
import { UPCOMING_EVENTS, UPCOMING_MONTHS, type UpcomingMonth } from "@/data/upcoming";
import { SiteHeader } from "@/components/SiteHeader";
import { Ticket } from "@/components/Ticket";

const FILTERS: EventFilter[] = ["Tout", ...CATEGORIES];

export default function UpcomingPage() {
  const [activeMonth, setActiveMonth] = useState<UpcomingMonth>("Janvier");
  const [activeCategory, setActiveCategory] = useState<EventFilter>("Tout");
  const [alerts, setAlerts] = useState<Set<string>>(() => new Set());

  // Keep this action as the single integration point for future alerts or notifications.
  const toggleAlert = (eventId: string) => {
    setAlerts((current) => {
      const next = new Set(current);
      if (next.has(eventId)) next.delete(eventId);
      else next.add(eventId);
      return next;
    });
  };

  const visibleEvents = UPCOMING_EVENTS.filter(
    (event) => event.month === activeMonth && (activeCategory === "Tout" || event.cat === activeCategory),
  );

  return (
    <div className="theme-upcoming">
      <main className="editorial-shell">
      <SiteHeader active="upcoming" />

      <section className="upcoming-intro" aria-label="Présentation de la page">
        <div>
          <span>Quoi :</span>
          <h1>Les pop-ups à venir</h1>
        </div>
        <div>
          <span>Quand :</span>
          <strong>Janvier à mars 2027</strong>
        </div>
        <div>
          <span>Comment :</span>
          <strong>Active l’alerte, on te prévient</strong>
        </div>
      </section>

      <section className="upcoming-section" aria-labelledby="month-heading">
        <div className="upcoming-controls">
          <div className="month-tabs" role="group" aria-label="Choisir un mois">
            {UPCOMING_MONTHS.map((month) => (
              <button
                key={month}
                type="button"
                aria-pressed={activeMonth === month}
                className={activeMonth === month ? "active" : ""}
                onClick={() => setActiveMonth(month)}
              >
                {month}
              </button>
            ))}
          </div>

          <div className="filter-list upcoming-filter-list" role="group" aria-label="Filtrer par catégorie">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={activeCategory === filter}
                className={activeCategory === filter ? "active" : ""}
                onClick={() => setActiveCategory(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="month-heading">
          <h2 id="month-heading">{activeMonth} 2027</h2>
          <p><strong>{visibleEvents.length}</strong> événements annoncés</p>
        </div>

        <div className="upcoming-list" aria-live="polite">
          {visibleEvents.length ? visibleEvents.map((event) => {
            const alertActive = alerts.has(event.id);
            return (
              <article className="upcoming-event-row" key={event.id}>
                <div className="upcoming-date" style={{ backgroundColor: CATEGORY_COLORS[event.cat] }} aria-label={`${event.dow} ${event.day} ${event.month}`}>
                  <span>{event.dow}</span>
                  <strong>{event.day}</strong>
                  <span>{event.month}</span>
                </div>

                <div className="upcoming-event-info">
                  <div className="upcoming-event-meta">
                    <span className="category-badge" style={{ backgroundColor: CATEGORY_COLORS[event.cat] }}>{event.cat}</span>
                    <span>{event.hours}</span>
                  </div>
                  <h3>{event.title}</h3>
                  <p className="upcoming-what"><strong>Quoi :</strong> {event.what} <span>·</span> <strong>Où :</strong> {event.where}</p>
                  <p className="brand-line">La marque : {event.about}</p>
                </div>

                <div className="upcoming-alert">
                  <Ticket
                    event={event}
                    reserved={alertActive}
                    onReserve={() => toggleAlert(event.id)}
                    variant="alert"
                    opens={event.opens}
                  />
                  <p><strong>{event.fans + Number(alertActive)}</strong> personnes intéressées</p>
                </div>
              </article>
            );
          }) : (
            <p className="upcoming-empty">Aucun événement annoncé dans cette catégorie pour {activeMonth.toLowerCase()}.</p>
          )}
        </div>
      </section>

      <aside className="organizer-callout">
        <div>
          <p>Tu organises un pop-up ?</p>
          <h2>Ajoute ton événement au calendrier Freebies</h2>
        </div>
        <Link href="/nous-rejoindre">Nous rejoindre <span aria-hidden="true">→</span></Link>
      </aside>

      <footer className="page-footer">
        <span>Freebies · Paris · 2026</span>
        <span>Maquette · événements, dates et marques à confirmer</span>
      </footer>
      </main>
    </div>
  );
}
