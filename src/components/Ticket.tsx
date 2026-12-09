"use client";

import { CATEGORY_COLORS } from "@/data/events";
import type { EventCategory } from "@/data/events";

interface TicketEvent {
  cat: EventCategory;
  title: string;
  code: string;
}

interface TicketProps {
  event: TicketEvent;
  reserved: boolean;
  onReserve: () => void;
  compact?: boolean;
  variant?: "reservation" | "alert";
  opens?: string;
}

export function Ticket({
  event,
  reserved,
  onReserve,
  compact = false,
  variant = "reservation",
  opens,
}: TicketProps) {
  const isAlert = variant === "alert";

  return (
    <button
      type="button"
      className={`event-ticket${reserved ? " is-reserved" : ""}${compact ? " ticket-compact" : ""}${isAlert ? " ticket-alert" : ""}`}
      style={{ "--ticket-color": CATEGORY_COLORS[event.cat] } as React.CSSProperties}
      onClick={onReserve}
      aria-label={isAlert ? "Activer l’alerte pour cet événement" : "Réserver mon ticket"}
      aria-pressed={reserved}
    >
      <span className="ticket-main">
        <span className="ticket-kicker">FREEBIES · {isAlert ? "ALERTE" : "TICKET"}</span>
        {isAlert && opens ? <span className="ticket-opens">Tickets dès le {opens}</span> : null}
        <span className="ticket-action">
          {isAlert ? (reserved ? "ALERTE ACTIVÉE ✓" : "M’ALERTER") : (reserved ? "RÉSERVÉ !" : "DÉTACHER MON TICKET")}
        </span>
        {!isAlert ? <span className="ticket-event-name">{event.title}</span> : null}
      </span>
      <span className="ticket-stub" aria-hidden="true">
        <span className="stub-admit">{isAlert ? (reserved ? "ACTIVÉ ✓" : "BIENTÔT") : (reserved ? "GARDÉ ✓" : "ADMIT ONE")}</span>
        <span className="stub-code">{event.code}</span>
        <span className="stub-brand">Freebies</span>
      </span>
    </button>
  );
}
