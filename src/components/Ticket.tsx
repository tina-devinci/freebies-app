"use client";

import { CATEGORY_COLORS, PopUpEvent } from "@/data/events";

interface TicketProps {
  event: PopUpEvent;
  reserved: boolean;
  onReserve: () => void;
  compact?: boolean;
}

export function Ticket({ event, reserved, onReserve, compact = false }: TicketProps) {
  return (
    <button
      type="button"
      className={`event-ticket${reserved ? " is-reserved" : ""}${compact ? " ticket-compact" : ""}`}
      style={{ "--ticket-color": CATEGORY_COLORS[event.cat] } as React.CSSProperties}
      onClick={onReserve}
      aria-label="Réserver mon ticket"
      aria-pressed={reserved}
    >
      <span className="ticket-main">
        <span className="ticket-kicker">FREEBIES · TICKET</span>
        <span className="ticket-action">{reserved ? "RÉSERVÉ !" : "DÉTACHER MON TICKET"}</span>
        <span className="ticket-event-name">{event.title}</span>
      </span>
      <span className="ticket-stub" aria-hidden="true">
        <span className="stub-admit">{reserved ? "GARDÉ ✓" : "ADMIT ONE"}</span>
        <span className="stub-code">{event.code}</span>
        <span className="stub-brand">Freebies</span>
      </span>
    </button>
  );
}
