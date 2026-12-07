"use client";

import { Navigation, Clock, Sparkles } from "lucide-react";
import { FreebieItem, NEIGHBORHOODS, NeighborhoodId, formatDistance } from "@/data/freebies";

interface InteractiveMapProps {
  items: FreebieItem[];
  neighborhoodId: NeighborhoodId;
  selectedId: string | null;
  claimedIds: Set<string>;
  maxDistanceMeters: number;
  onSelect: (id: string) => void;
  onClaimClick: (item: FreebieItem) => void;
}

export function InteractiveMap({
  items,
  neighborhoodId,
  selectedId,
  claimedIds,
  maxDistanceMeters,
  onSelect,
  onClaimClick,
}: InteractiveMapProps) {
  const neighborhood =
    NEIGHBORHOODS.find((n) => n.id === neighborhoodId) ?? NEIGHBORHOODS[0];
  const selectedItem = items.find((i) => i.id === selectedId) ?? items[0] ?? null;

  const radiusPercent =
    maxDistanceMeters <= 500 ? 22 : maxDistanceMeters <= 1000 ? 33 : 44;

  return (
    <div className="flex flex-col rounded-[28px] border-[3px] border-cobalt bg-white p-4 sm:p-5 phone-frame-shadow">
      {/* Map top status bar */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <span className="font-brand text-2xl font-bold text-cobalt leading-none">
            Freebies
          </span>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-muted">
            <span className="inline-block h-2 w-2 rounded-full bg-pink-bright animate-pulse" />
            Autour de toi · {neighborhood.label}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1.5 font-mono text-[11px] font-semibold text-cobalt">
          <Navigation className="h-3 w-3" />
          Rayon {formatDistance(maxDistanceMeters)}
        </span>
      </div>

      {/* Stylized Vector Map */}
      <div className="relative h-[320px] sm:h-[370px] w-full overflow-hidden rounded-2xl border border-cobalt/15 bg-[#F6F7FC]">
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full select-none"
          role="img"
          aria-label={`Carte interactive de ${neighborhood.label}`}
        >
          {/* Subtle background blocks */}
          <rect width="400" height="300" fill="#F5F6FB" />
          <rect x="24" y="22" width="84" height="58" rx="8" fill="#ECEEF7" />
          <rect x="128" y="18" width="96" height="62" rx="8" fill="#ECEEF7" />
          <rect x="246" y="24" width="124" height="54" rx="8" fill="#ECEEF7" />
          <rect x="26" y="100" width="94" height="72" rx="8" fill="#ECEEF7" />
          <rect x="142" y="102" width="108" height="66" rx="8" fill="#ECEEF7" />
          <rect x="270" y="98" width="102" height="78" rx="8" fill="#ECEEF7" />
          <rect x="30" y="194" width="110" height="78" rx="8" fill="#ECEEF7" />
          <rect x="160" y="192" width="98" height="82" rx="8" fill="#ECEEF7" />
          <rect x="278" y="196" width="92" height="74" rx="8" fill="#ECEEF7" />

          {/* Park patch */}
          <rect x="284" y="110" width="58" height="44" rx="12" fill="#E6F4EC" />

          {/* Main avenues */}
          <path
            d="M 0 90 L 400 84 M 0 182 L 400 186 M 118 0 L 124 300 M 258 0 L 252 300"
            stroke="#FFFFFF"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 18 280 Q 190 155 385 32"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeDasharray="2 0"
          />

          {/* Neighborhood street / metro tags */}
          <text x="40" y="42" fontSize="9" fill="#8A90A6" fontWeight="600">
            M {neighborhood.landmarks[0]}
          </text>
          <text x="274" y="42" fontSize="9" fill="#8A90A6" fontWeight="600">
            M {neighborhood.landmarks[1]}
          </text>
          <text x="42" y="255" fontSize="9" fill="#8A90A6" fontWeight="600">
            M {neighborhood.landmarks[2]}
          </text>
          <text x="286" y="255" fontSize="9" fill="#8A90A6" fontWeight="600">
            M {neighborhood.landmarks[3]}
          </text>
          <text x="155" y="148" fontSize="8.5" fill="#9AA0B5" fontWeight="500">
            {neighborhood.centerLabel}
          </text>

          {/* Walking radius ring around user */}
          <circle
            cx="200"
            cy="150"
            r={radiusPercent * 3}
            fill="rgba(31, 63, 232, 0.06)"
            stroke="rgba(31, 63, 232, 0.25)"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
        </svg>

        {/* User current position pin */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          aria-hidden="true"
        >
          <span className="absolute -inset-3 rounded-full bg-cobalt/25 animate-pulse-ring" />
          <span className="relative flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-cobalt shadow-md" />
          <span className="mt-1 block -translate-x-1/3 rounded-full bg-ink/85 px-2 py-0.5 text-[10px] font-semibold text-white whitespace-nowrap">
            Toi
          </span>
        </div>

        {/* Interactive Freebie Pins */}
        {items.map((item) => {
          const isSelected = selectedItem?.id === item.id;
          const isClaimed = claimedIds.has(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              style={{ left: `${item.mapX}%`, top: `${item.mapY}%` }}
              aria-label={`${item.title} (${formatDistance(item.distanceMeters)})`}
              className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-150 ${
                isSelected ? "z-20 scale-110" : "z-10 hover:z-20 hover:scale-105"
              }`}
            >
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-md border ${
                  isSelected
                    ? "bg-cobalt text-white border-white ring-4 ring-cobalt/20"
                    : isClaimed
                    ? "bg-white text-cobalt border-cobalt"
                    : "bg-blush text-ink border-pink-bright/40"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isSelected ? "bg-pink-bright" : "bg-magenta"
                  }`}
                />
                <span className="max-w-[96px] truncate">{item.title}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected pin bottom sheet preview (matching the phone CTA in Freebies.pdf) */}
      {selectedItem ? (
        <div className="mt-3 rounded-2xl bg-blush p-3.5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-magenta">
                  {selectedItem.category}
                </span>
                <span className="text-[11px] font-mono text-muted">
                  · {formatDistance(selectedItem.distanceMeters)}
                </span>
              </div>
              <p className="mt-0.5 text-sm font-bold text-ink truncate">
                {selectedItem.title} — {selectedItem.brand}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                <Clock className="h-3 w-3 text-magenta shrink-0" />
                <span className="truncate">
                  {selectedItem.address} · {selectedItem.remainingTimeLabel}
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onClaimClick(selectedItem)}
            className="mt-3 w-full cursor-pointer rounded-full bg-cobalt py-2.5 text-center text-sm font-semibold text-white transition hover:bg-cobalt-dark active:scale-[0.99]"
          >
            {claimedIds.has(selectedItem.id)
              ? "Voir mon pass Freebie"
              : "Je le demande"}
          </button>
        </div>
      ) : (
        <div className="mt-3 rounded-2xl bg-canvas p-4 text-center text-xs text-muted">
          <Sparkles className="mx-auto mb-1 h-4 w-4 text-magenta" />
          Aucun freebie ne correspond à ces filtres dans ce rayon. Élargis ton rayon ou change de catégorie.
        </div>
      )}
    </div>
  );
}
