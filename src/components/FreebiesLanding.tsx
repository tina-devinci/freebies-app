"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  CATEGORY_COLORS,
  CATEGORIES,
  EVENTS,
  EventFilter,
  PopUpEvent,
} from "@/data/events";
import { Ticket } from "./Ticket";
import { SiteHeader } from "./SiteHeader";

const FEATURED_IDS = ["org1", "nin1", "audi1", "tei1", "race1", "rhode1", "vin1", "skin2", "pur1"];
const FEATURED_EVENTS = FEATURED_IDS
  .map((id) => EVENTS.find((event) => event.id === id))
  .filter((event): event is PopUpEvent => event !== undefined);
const FILTERS: EventFilter[] = ["Tout", ...CATEGORIES];
const SOCIAL_VIDEOS = [
  { title: "Rhode · café pop-up", date: "5 déc. 2026", cat: "Nourriture", img: "/images/rhode.jpg", video: "" },
  { title: "Gisou · honey bar", date: "6 déc. 2026", cat: "Beauté", img: "/images/gisou.jpg", video: "" },
  { title: "Bakery pop-up", date: "1 déc. 2026", cat: "Nourriture", img: "/images/bakery.jpg", video: "" },
  { title: "Prada · photobooth parfum", date: "28 nov. 2026", cat: "Beauté", img: "/images/prada.jpg", video: "" },
  { title: "Medicube · bar à masques", date: "22 nov. 2026", cat: "Beauté", img: "/images/medicube.jpg", video: "" },
] as const;

function distanceInMeters(distance: string) {
  const match = distance.match(/([\d.,]+)\s*(km|m)/i);
  if (!match) return Number.POSITIVE_INFINITY;
  const amount = Number(match[1].replace(",", "."));
  return match[2].toLowerCase() === "km" ? amount * 1000 : amount;
}

function formatCount(value: number) {
  return new Intl.NumberFormat("fr-FR").format(value);
}

function EventPhoto({
  event,
  className,
  priority = false,
}: {
  event: PopUpEvent;
  className: string;
  priority?: boolean;
}) {
  const [unavailable, setUnavailable] = useState(!event.img);
  const imageSizes = className === "featured-image"
    ? "(max-width: 850px) 100vw, (max-width: 1200px) 50vw, 58vw"
    : "(max-width: 600px) 100vw, (max-width: 850px) 50vw, (max-width: 1150px) 33vw, 25vw";

  if (!event.img || unavailable) {
    return (
      <div
        className={`photo-placeholder ${className}`}
        style={{ borderColor: CATEGORY_COLORS[event.cat] }}
        role="img"
        aria-label={`Photo à venir : ${event.title}`}
      >
        <span>Photo à venir</span>
      </div>
    );
  }

  return (
    <div className={`event-photo ${className}`}>
      <Image
        src={event.img}
        alt={event.alt}
        fill
        priority={priority}
        sizes={imageSizes}
        quality={90}
        className="object-cover"
        onError={() => setUnavailable(true)}
      />
    </div>
  );
}

function EventStats({ event, reserved }: { event: PopUpEvent; reserved: boolean }) {
  return (
    <div className="event-stats" aria-label="Informations de fréquentation">
      <div><span>Attente</span><strong>{event.wait} min</strong></div>
      <div><span>Restants</span><strong>{Math.max(0, event.left - Number(reserved))}</strong></div>
      <div><span>Attendus</span><strong>{event.coming + Number(reserved)}</strong></div>
    </div>
  );
}

function EventDetails({ event }: { event: PopUpEvent }) {
  return (
    <dl className="event-details">
      <div><dt>Quoi</dt><dd>{event.what}</dd></div>
      <div><dt>Quand</dt><dd>{event.when}</dd></div>
      <div><dt>Où</dt><dd>{event.where}</dd></div>
    </dl>
  );
}

function EventTicket({
  event,
  reservedIds,
  reserve,
  compact,
}: {
  event: PopUpEvent;
  reservedIds: Set<string>;
  reserve: (eventId: string) => void;
  compact?: boolean;
}) {
  return (
    <Ticket
      event={event}
      reserved={reservedIds.has(event.id)}
      onReserve={() => reserve(event.id)}
      compact={compact}
    />
  );
}

export function FreebiesLanding() {
  const [activeFilter, setActiveFilter] = useState<EventFilter>("Tout");
  const [activeSlide, setActiveSlide] = useState(0);
  const [reservedIds, setReservedIds] = useState<Set<string>>(() => new Set());
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [activeSocialSlide, setActiveSocialSlide] = useState(0);

  // Keep this action as the single integration point for a future reservation API.
  const reserve = (eventId: string) => {
    setReservedIds((current) => {
      const next = new Set(current);
      if (next.has(eventId)) next.delete(eventId);
      else next.add(eventId);
      return next;
    });
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % FEATURED_EVENTS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const visibleEvents = EVENTS.filter(
    (event) => activeFilter === "Tout" || event.cat === activeFilter,
  );
  const displayedEvents = showAllEvents ? visibleEvents : visibleEvents.slice(0, 8);
  const featured = FEATURED_EVENTS[activeSlide];
  const reservedCount = reservedIds.size;
  const closestEvent = [...EVENTS].sort(
    (first, second) => distanceInMeters(first.dist) - distanceInMeters(second.dist),
  )[0];
  const freebiesLeft = Math.max(
    0,
    EVENTS.reduce((total, event) => total + event.left, 0) - reservedCount,
  );
  const peopleComing = EVENTS.reduce((total, event) => total + event.coming, 0) + reservedCount;

  return (
    <div className="theme-home">
      <main className="editorial-shell">
      <SiteHeader active="home" />

      {featured && <section className="featured-section" aria-labelledby="featured-heading">
        <div className="section-heading featured-heading">
          <span className="section-index">01 / À LA UNE</span>
          <h2 id="featured-heading">À la une <span>·</span> Les pop-ups du moment</h2>
          <span className="mono-note">{String(activeSlide + 1).padStart(2, "0")} / {String(FEATURED_EVENTS.length).padStart(2, "0")}</span>
        </div>

        <div className="featured-grid" aria-live="polite">
          <EventPhoto key={featured.id} event={featured} className="featured-image" priority />
          <article className="featured-copy">
            <div className="featured-copy-top">
              <span className="category-badge" style={{ backgroundColor: CATEGORY_COLORS[featured.cat] }}>{featured.cat}</span>
              <span className="distance-label">À {featured.dist}</span>
            </div>
            <h3>{featured.title}</h3>
            <p className="brand-line">La marque : {featured.about}</p>
            <EventDetails event={featured} />
            <EventStats event={featured} reserved={reservedIds.has(featured.id)} />
            <EventTicket event={featured} reservedIds={reservedIds} reserve={reserve} />
          </article>
        </div>

        <div className="slider-controls">
          <button type="button" className="slider-arrow" aria-label="Événement précédent" onClick={() => setActiveSlide((activeSlide + FEATURED_EVENTS.length - 1) % FEATURED_EVENTS.length)}><ArrowLeft size={17} /></button>
          <div className="slider-dots" role="group" aria-label="Choisir un événement à la une">
            {FEATURED_EVENTS.map((event, index) => <button key={event.id} type="button" aria-label={`Afficher ${event.title}`} aria-current={index === activeSlide ? "true" : undefined} className={index === activeSlide ? "active" : ""} onClick={() => setActiveSlide(index)} />)}
          </div>
          <button type="button" className="slider-arrow" aria-label="Événement suivant" onClick={() => setActiveSlide((activeSlide + 1) % FEATURED_EVENTS.length)}><ArrowRight size={17} /></button>
        </div>
      </section>}

      <section className="home-stats-band" aria-label="Chiffres des pop-ups Freebies">
        <div className="home-stats-grid">
          <div><span>Pop-ups en ce moment</span><strong>{formatCount(EVENTS.length)}</strong></div>
          <div><span>Cadeaux à récupérer</span><strong>{formatCount(freebiesLeft)}</strong></div>
          <div><span>Personnes en route</span><strong>{formatCount(peopleComing)}</strong></div>
        </div>
        {closestEvent && <a className="closest-event-ticket" href="#popups">
          <span className="closest-ticket-main">
            <span className="closest-ticket-kicker">FREEBIES · TICKET</span>
            <strong>TROUVER MON POP-UP ↓</strong>
            <span>Le plus proche est à {closestEvent.dist} ({closestEvent.title})</span>
          </span>
          <span className="closest-ticket-stub">
            <span>ADMIT ONE</span>
            <strong>FRB-{EVENTS.length}</strong>
            <span>Freebies</span>
          </span>
        </a>}
      </section>

      <section className="popups-section" id="popups" aria-labelledby="popups-heading">
        <div className="section-heading popups-heading">
          <div><span className="section-index">02 / À DÉCOUVRIR</span><h2 id="popups-heading">Les pop-ups du moment</h2></div>
          <p><strong>{visibleEvents.length}</strong> événements gratuits près de toi</p>
        </div>
        <div className="filter-list" role="group" aria-label="Filtrer les événements">
          {FILTERS.map((filter) => <button key={filter} type="button" className={activeFilter === filter ? "active" : ""} aria-pressed={activeFilter === filter} onClick={() => { setActiveFilter(filter); setShowAllEvents(false); }}>{filter}</button>)}
        </div>
        <div className="event-grid">
          {displayedEvents.map((event) => {
            const reserved = reservedIds.has(event.id);
            return (
              <article className="event-card" key={event.id}>
                <EventPhoto event={event} className="card-image" />
                <div className="card-content">
                  <div className="card-meta"><span className="category-badge" style={{ backgroundColor: CATEGORY_COLORS[event.cat] }}>{event.cat}</span></div>
                  <h3>{event.title}</h3>
                  <p className="card-when">Quand : {event.when}</p>
                  <p className="card-prize">À gagner : <strong>{event.what}</strong></p>
                  <EventStats event={event} reserved={reserved} />
                  <EventTicket event={event} reservedIds={reservedIds} reserve={reserve} compact />
                </div>
              </article>
            );
          })}
        </div>
        {visibleEvents.length > 8 && <button className="show-more-events" type="button" onClick={() => setShowAllEvents((current) => !current)}>
          {showAllEvents ? "Voir moins ↑" : `Voir plus (${visibleEvents.length - 8} autres pop-ups) ↓`}
        </button>}
      </section>

      <section className="social-section" id="hot" aria-labelledby="social-heading">
        <div className="section-heading social-heading">
          <div><span className="section-index">03 / HOT ON SOCIAL</span><h2 id="social-heading">Hot on social</h2></div>
          <p>Les meilleurs moments des pop-ups passés, en vidéo</p>
        </div>
        <div className="social-carousel">
          {Array.from({ length: Math.min(2, SOCIAL_VIDEOS.length) }, (_, offset) => {
            const video = SOCIAL_VIDEOS[(activeSocialSlide + offset) % SOCIAL_VIDEOS.length];
            return <article className="social-card" key={`${activeSocialSlide}-${offset}`}>
              {video.video ? <video className="social-card-media" src={video.video} controls playsInline /> : <Image className="social-card-media" src={video.img} alt={`Souvenir du pop-up ${video.title}`} fill sizes="(max-width: 600px) 44vw, 340px" />}
              <span className="social-coming-badge">Vidéo à venir</span>
              {!video.video && <span className="social-play-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>}
              <div className="social-card-caption">
                <strong>{video.title}</strong>
                <span>{video.date}</span>
                <span className="social-category" style={{ backgroundColor: CATEGORY_COLORS[video.cat] }}>{video.cat}</span>
              </div>
            </article>;
          })}
        </div>
        <div className="social-controls">
          <button type="button" className="slider-arrow" aria-label="Vidéo précédente" onClick={() => setActiveSocialSlide((activeSocialSlide + SOCIAL_VIDEOS.length - 1) % SOCIAL_VIDEOS.length)}><ArrowLeft size={17} /></button>
          <span className="mono-note">{String(activeSocialSlide + 1).padStart(2, "0")} / {String(SOCIAL_VIDEOS.length).padStart(2, "0")}</span>
          <button type="button" className="slider-arrow" aria-label="Vidéo suivante" onClick={() => setActiveSocialSlide((activeSocialSlide + 1) % SOCIAL_VIDEOS.length)}><ArrowRight size={17} /></button>
        </div>
      </section>

      <section className="how-section" id="comment" aria-labelledby="how-heading">
        <div className="section-heading"><span className="section-index">04 / SIMPLE COMME BONJOUR</span><h2 id="how-heading">Comment ça marche</h2></div>
        <div className="how-grid">
          <article><span>01</span><h3>Tu repères</h3><p>Les pop-ups gratuits autour de toi, en un coup d’œil.</p></article>
          <article><span>02</span><h3>Tu détaches ton ticket</h3><p>Un clic, ta place est réservée et tu connais l’attente.</p></article>
          <article><span>03</span><h3>Les marques s’organisent</h3><p>Les organisateurs savent combien de personnes arrivent : bon stock, moins d’attente.</p></article>
        </div>
      </section>

      <footer className="page-footer"><span>Freebies · Paris · 2026</span><span>Maquette · événements fictifs, photos d’illustration</span><span className="footer-reserved">{reservedCount} ticket{reservedCount === 1 ? "" : "s"} gardé{reservedCount === 1 ? "" : "s"}</span></footer>
      </main>
    </div>
  );
}
