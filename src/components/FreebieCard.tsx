import { Clock, MapPin, Sparkles, CheckCircle2 } from "lucide-react";
import { FreebieItem, formatDistance } from "@/data/freebies";

interface FreebieCardProps {
  item: FreebieItem;
  isSelected: boolean;
  isClaimed: boolean;
  matchReasons: string[];
  onSelect: (id: string) => void;
  onClaimClick: (item: FreebieItem) => void;
}

export function FreebieCard({
  item,
  isSelected,
  isClaimed,
  matchReasons,
  onSelect,
  onClaimClick,
}: FreebieCardProps) {
  return (
    <article
      onClick={() => onSelect(item.id)}
      className={`group cursor-pointer rounded-2xl p-4 transition-all duration-150 ${
        isSelected
          ? "bg-blush ring-2 ring-cobalt shadow-[0_12px_28px_-12px_rgba(31,63,232,0.28)]"
          : "bg-blush/85 hover:bg-blush-hover border border-transparent hover:border-cobalt/30"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="inline-flex items-center rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-magenta">
              {item.category}
            </span>
            {matchReasons.length > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-cobalt/10 px-2.5 py-0.5 text-[11px] font-semibold text-cobalt">
                <Sparkles className="h-3 w-3" />
                Pour toi · {matchReasons[0]}
              </span>
            )}
          </div>

          <h3 className="text-base font-bold text-ink leading-snug">
            {item.title}
          </h3>
          <p className="mt-0.5 text-sm text-muted">
            {item.shortSubtitle.split("·")[0].trim()} ·{" "}
            <span className="font-mono text-xs font-semibold text-ink">
              {formatDistance(item.distanceMeters)}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClaimClick(item);
          }}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
            isClaimed
              ? "bg-white text-cobalt border border-cobalt/30 hover:bg-cobalt/5 inline-flex items-center gap-1.5"
              : "bg-cobalt text-white hover:bg-cobalt-dark shadow-sm active:scale-[0.98]"
          }`}
        >
          {isClaimed ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Mon pass</span>
            </>
          ) : (
            <span>Je le demande</span>
          )}
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-magenta/10 pt-2.5 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <MapPin className="h-3.5 w-3.5 text-cobalt" />
          <span className="truncate max-w-[200px] sm:max-w-[240px]">
            {item.brand}
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-magenta">
          <Clock className="h-3.5 w-3.5" />
          {item.remainingTimeLabel} · {item.remainingStock} restants
        </span>
      </div>
    </article>
  );
}
