"use client";

import { CheckCircle2, Clock, MapPin, ShieldCheck, X } from "lucide-react";
import { ClaimRecord, FreebieItem, formatDistance } from "@/data/freebies";
import { QrCodeSvg } from "./QrCodeSvg";

interface ClaimModalProps {
  item: FreebieItem | null;
  claim: ClaimRecord | null;
  onClose: () => void;
  onConfirmClaim: (item: FreebieItem) => void;
  onCancelClaim: (freebieId: string) => void;
}

export function ClaimModal({
  item,
  claim,
  onClose,
  onConfirmClaim,
  onCancelClaim,
}: ClaimModalProps) {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="claim-modal-title"
    >
      <div
        className="w-full max-w-md rounded-[28px] border-[3px] border-cobalt bg-white p-6 phone-frame-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center rounded-full bg-blush px-3 py-1 text-xs font-semibold text-magenta">
              {item.category} · {formatDistance(item.distanceMeters)}
            </span>
            <h2
              id="claim-modal-title"
              className="mt-2.5 text-xl font-bold text-ink"
            >
              {item.title}
            </h2>
            <p className="text-sm font-medium text-muted">{item.brand}</p>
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

        <p className="mt-4 text-sm leading-relaxed text-muted">
          {item.description}
        </p>

        <div className="mt-4 space-y-2 rounded-2xl bg-canvas p-3.5 text-xs text-ink">
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-cobalt shrink-0" />
            <span>{item.address}</span>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-magenta shrink-0" />
            <span>
              {item.remainingTimeLabel} ({item.remainingStock} restants)
            </span>
          </p>
        </div>

        {claim ? (
          <div className="mt-5 rounded-2xl border border-cobalt/20 bg-blush/70 p-4 text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-cobalt">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Demande explicite enregistrée
            </div>

            <div className="mt-3 flex flex-col items-center">
              <QrCodeSvg seed={claim.ticketCode} />
              <p className="mt-2.5 font-mono text-sm font-bold tracking-wider text-ink">
                {claim.ticketCode}
              </p>
              <p className="mt-1 text-xs text-muted">{item.pickupNote}</p>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 cursor-pointer rounded-full bg-cobalt py-2.5 text-xs font-semibold text-white transition hover:bg-cobalt-dark"
              >
                Fermer
              </button>
              <button
                type="button"
                onClick={() => onCancelClaim(item.id)}
                className="cursor-pointer rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-magenta transition hover:bg-blush"
              >
                Annuler
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5">
            <div className="mb-4 flex items-start gap-2.5 rounded-2xl bg-blush/80 p-3.5 text-xs leading-relaxed text-ink">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
              <p>
                <strong>Demande explicite (Loi AGEC) :</strong> en cliquant sur
                &laquo;&nbsp;Je le demande&nbsp;&raquo;, tu formules une demande
                explicite pour recevoir gratuitement cette offre ou cet
                échantillon.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onConfirmClaim(item)}
              className="w-full cursor-pointer rounded-full bg-cobalt py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-cobalt-dark active:scale-[0.99]"
            >
              Je le demande
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
