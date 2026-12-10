"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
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
import { toggleTicket, useFreebiesStore } from "@/lib/store";
import { resolveWhen } from "@/lib/dates";

const FEATURED_IDS = ["org1", "nin1", "audi1", "tei1", "race1", "rhode1", "vin1", "skin2", "pur1"];
const FEATURED_EVENTS = FEATURED_IDS
  .map((id) => EVENTS.find((event) => event.id === id))
  .filter((event): event is PopUpEvent => event !== undefined);
const FILTERS: EventFilter[] = ["Tout", ...CATEGORIES];
const SOCIAL_VIDEOS = [
  { title: "Rhode · café pop-up", img: "/images/rhode.jpg", video: "/videos/hot-rhode.mp4" },
  { title: "Gisou · honey bar", img: "/images/gisou.jpg", video: "/videos/hot-gisou.mp4" },
  { title: "Teisseire · bar à sirops", img: "/images/teisseire.jpg", video: "/videos/hot-teisseire.mp4" },
  { title: "Prada · photobooth parfum", img: "/images/prada.jpg", video: "/videos/hot-prada.mp4" },
] as const;

function SocialCard({ video }: { video: { title: string; img: string; video: string } }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    const element = ref.current;
    if (!element) return;
    void element.play();
    setPlaying(true);
  };
  const stop = () => {
    const element = ref.current;
    if (!element) return;
    element.pause();
    setPlaying(false);
  };

  return (
    <article className="social-card" onMouseEnter={start} onMouseLeave={stop}>
      <div className="social-frame">
        <video
          ref={ref}
          className="social-card-media"
          src={video.video}
          poster={video.img}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`Extrait vidéo : ${video.title}`}
        />
        {!playing && <span className="social-play-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>}
      </div>
      <h3 className="social-title">{video.title}</h3>
    </article>
  );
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
    : "(max-width: 600px) 100vw, (max-width: 849px) 50vw, 33vw";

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

function EventTicket({
  event,
  reservedIds,
  reserve,
  compact,
}: {
  event: PopUpEvent;
  reservedIds: Set<string>;
  reserve: (event: PopUpEvent) => void;
  compact?: boolean;
}) {
  return (
    <Ticket
      event={event}
      reserved={reservedIds.has(event.id)}
      onReserve={() => reserve(event)}
      compact={compact}
    />
  );
}

export function FreebiesLanding() {
  const [activeFilter, setActiveFilter] = useState<EventFilter>("Tout");
  const [activeSlide, setActiveSlide] = useState(0);
  const [showAllEvents, setShowAllEvents] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoPaused, setVideoPaused] = useState(false);
  const store = useFreebiesStore();

  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setVideoPaused(false);
    } else {
      video.pause();
      setVideoPaused(true);
    }
  };
  const reservedIds = useMemo(() => new Set(store.tickets.map((ticket) => ticket.id)), [store.tickets]);

  // Single integration point for reservations: localStorage keeps landing and Mon compte in sync.
  const reserve = (event: PopUpEvent) => {
    toggleTicket({
      id: event.id,
      title: event.title,
      cat: event.cat,
      code: event.code,
      img: event.img,
      alt: event.alt,
      what: event.what,
      when: event.when,
      dateISO: event.dateISO,
      where: event.where,
      wait: event.wait,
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
  const displayedEvents = showAllEvents ? visibleEvents : visibleEvents.slice(0, 6);
  const featured = FEATURED_EVENTS[activeSlide];
  const reservedCount = reservedIds.size;
  const freebiesLeft = Math.max(
    0,
    EVENTS.reduce((total, event) => total + event.left, 0) - reservedCount,
  );

  return (
    <div className="theme-home">
      <main className="editorial-shell">
        <SiteHeader active="home" />

          <section className="appli-section" id="appli" aria-labelledby="appli-heading">
          <span className="section-index appli-index">01 / L’APPLI</span>
          <div className="appli-band">
            <div className="appli-video-wrap">
              <video ref={videoRef} className="appli-video" src="/videos/freebies-app-motion.mp4" autoPlay muted loop playsInline />
              <button
                type="button"
                className="appli-video-toggle"
                aria-label={videoPaused ? "Reprendre la vidéo" : "Mettre la vidéo en pause"}
                onClick={toggleVideo}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {videoPaused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
                </svg>
              </button>
            </div>
            <div className="appli-copy">
              <span className="appli-kicker">L’appli Freebies</span>
              <h2 id="appli-heading">Le gratuit,<br />dans ta poche.</h2>
              <p className="appli-text">Télécharge l’appli : tu vois les pop-ups autour de toi, tu détaches ton ticket, tu y vas.</p>
              <div className="appli-stores">
                <a href="#">App Store</a>
                <a href="#">Google Play</a>
              </div>
            </div>
          </div>
        </section>

        <section className="how-section" id="comment" aria-label="Comment ça marche">
          <div className="how-grid">
            <article><span className="how-num">01</span><h3>Tu repères</h3></article>
            <article><span className="how-num">02</span><h3>Tu détaches ton ticket</h3></article>
            <article><span className="how-num">03</span><h3>Tu y vas</h3></article>
          </div>
        </section>

      {featured && (
          <section className="featured-section" aria-labelledby="featured-heading">
            <div className="section-heading featured-heading">
              <span className="section-index">02 / À LA UNE</span>
              <h2 id="featured-heading">À la une <span>·</span> Les pop-ups du moment</h2>
              <span className="mono-note">{String(activeSlide + 1).padStart(2, "0")} / {String(FEATURED_EVENTS.length).padStart(2, "0")}</span>
            </div>

            <div className="featured-grid" aria-live="polite">
              <EventPhoto key={featured.id} event={featured} className="featured-image" priority />
              <article className="featured-copy">
                <span className="category-badge" style={{ backgroundColor: CATEGORY_COLORS[featured.cat] }}>{featured.cat}</span>
                <h3>{featured.title}</h3>
                <div className="featured-offer">
                  <p className="featured-what">{featured.what}</p>
                  <p className="featured-when">{resolveWhen(featured.when, featured.dateISO)} · ~{featured.wait} min d’attente</p>
                </div>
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
          </section>
        )}

        <div className="home-counts">
          <p><strong>{formatCount(EVENTS.length)}</strong> pop-ups en ce moment · <strong>{formatCount(freebiesLeft)}</strong> cadeaux à récupérer</p>
          <a href="#popups">Trouver mon pop-up ↓</a>
        </div>

        <section className="popups-section" id="popups" aria-labelledby="popups-heading">
          <div className="section-heading popups-heading">
            <div><span className="section-index">03 / À DÉCOUVRIR</span><h2 id="popups-heading">Les pop-ups du moment</h2></div>
          </div>
          <div className="filter-list" role="group" aria-label="Filtrer les événements">
            {FILTERS.map((filter) => <button key={filter} type="button" className={activeFilter === filter ? "active" : ""} aria-pressed={activeFilter === filter} onClick={() => { setActiveFilter(filter); setShowAllEvents(false); }}>{filter}</button>)}
          </div>
          <div className="event-grid">
            {displayedEvents.map((event) => {
              const reserved = reservedIds.has(event.id);
              const left = Math.max(0, event.left - Number(reserved));
              return (
                <article className="event-card" key={event.id}>
                  <EventPhoto event={event} className="card-image" />
                  <div className="card-content">
                    <div className="card-meta"><span className="category-badge" style={{ backgroundColor: CATEGORY_COLORS[event.cat] }}>{event.cat}</span></div>
                    <h3>{event.title}</h3>
                    <p className="card-what">{event.what}</p>
                    <p className="card-line">{resolveWhen(event.when, event.dateISO)} · ~{event.wait} min · {left} restants</p>
                    <div className="card-ticket">
                      <EventTicket event={event} reservedIds={reservedIds} reserve={reserve} compact />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          {visibleEvents.length > 6 && (
            <button className="show-more-events" type="button" onClick={() => setShowAllEvents((current) => !current)}>
              {showAllEvents ? "Voir moins ↑" : `Voir plus (${visibleEvents.length - 6} autres pop-ups) ↓`}
            </button>
          )}
        </section>

        <section className="social-section" id="hot" aria-labelledby="social-heading">
          <div className="section-heading social-heading">
            <div><span className="section-index">04 / HOT ON SOCIAL</span><h2 id="social-heading">Hot on social</h2></div>
            <p>Les meilleurs moments des pop-ups passés, en vidéo</p>
          </div>
          <div className="social-grid">
            {SOCIAL_VIDEOS.map((video) => <SocialCard key={video.title} video={video} />)}
          </div>
        </section>

        <footer className="page-footer"><span>Freebies · Paris · 2026</span><span>Maquette · événements fictifs, photos d’illustration</span><span className="footer-reserved">{reservedCount} ticket{reservedCount === 1 ? "" : "s"} gardé{reservedCount === 1 ? "" : "s"}</span></footer>
      </main>
    </div>
  );
}