"use client";

import { Ticket, Trash2, X } from "lucide-react";
import { ClaimRecord, FreebieItem, formatDistance } from "@/data/freebies";

interface MyClaimsModalProps {
  isOpen: boolean;
  claims: ClaimRecord[];
  items: FreebieItem[];
  onClose: () => void;
  onOpenTicket: (item: FreebieItem) => void;
  onCancelClaim: (freebieId: string) => void;
}

export function MyClaimsModal({
  isOpen,
  claims,
  items,
  onClose,
  onOpenTicket,
  onCancelClaim,
}: MyClaimsModalProps) {
  if (!isOpen) return null;

  const claimedItems = claims
    .map((claim) => ({
      claim,
      item: items.find((i) => i.id === claim.freebieId),
    }))
    .filter(
      (entry): entry is { claim: ClaimRecord; item: FreebieItem } =>
        Boolean(entry.item)
    );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="claims-modal-title"
    >
      <div
        className="w-full max-w-md rounded-[28px] border-[3px] border-cobalt bg-white p-6 phone-frame-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1 text-xs font-semibold text-magenta">
              <Ticket className="h-3.5 w-3.5" />
              Mes demandes actives ({claimedItems.length})
            </span>
            <h2
              id="claims-modal-title"
              className="mt-2.5 text-xl font-bold text-ink"
            >
              Tes pass Freebies
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="cursor-pointer rounded-full bg-canvas p-2 text-muted transition hover:bg-blush hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {claimedItems.length === 0 ? (
          <div className="mt-5 rounded-2xl bg-canvas p-6 text-center">
            <p className="text-sm font-semibold text-ink">
              Aucun freebie réservé pour le moment
            </p>
            <p className="mt-1 text-xs text-muted">
              Clique sur &laquo;&nbsp;Je le demande&nbsp;&raquo; sur une offre de
              la carte pour générer ton pass instantané.
            </p>
          </div>
        ) : (
          <div className="mt-4 max-h-[360px] space-y-3 overflow-y-auto pr-1">
            {claimedItems.map(({ claim, item }) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-2xl bg-blush p-3.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-ink truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-muted">
                    {item.brand} · {formatDistance(item.distanceMeters)}
                  </p>
                  <p className="mt-1 font-mono text-[11px] font-bold text-cobalt">
                    Pass {claim.ticketCode} · {item.remainingTimeLabel}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenTicket(item);
                    }}
                    className="cursor-pointer rounded-full bg-cobalt px-3 py-1.5 text-xs font-semibold text-white hover:bg-cobalt-dark"
                  >
                    QR
                  </button>
                  <button
                    type="button"
                    onClick={() => onCancelClaim(item.id)}
                    aria-label={`Annuler ${item.title}`}
                    className="cursor-pointer rounded-full bg-white p-1.5 text-magenta hover:bg-white/80"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
