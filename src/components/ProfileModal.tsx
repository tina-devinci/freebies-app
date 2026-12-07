"use client";

import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import {
  INTEREST_OPTIONS,
  InterestTag,
  NEIGHBORHOODS,
  SKIN_TYPES,
  UserProfile,
} from "@/data/freebies";

interface ProfileModalProps {
  isOpen: boolean;
  profile: UserProfile;
  onClose: () => void;
  onSave: (next: UserProfile) => void;
}

export function ProfileModal({
  isOpen,
  profile,
  onClose,
  onSave,
}: ProfileModalProps) {
  const [draft, setDraft] = useState<UserProfile>(profile);

  if (!isOpen) return null;

  const toggleInterest = (tag: InterestTag) => {
    setDraft((prev) => {
      const exists = prev.interests.includes(tag);
      const nextInterests = exists
        ? prev.interests.filter((t) => t !== tag)
        : [...prev.interests, tag];
      return { ...prev, interests: nextInterests };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-[28px] border-[3px] border-cobalt bg-white p-6 phone-frame-shadow"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1 text-xs font-semibold text-magenta">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              03 · Un profil qui te ressemble
            </span>
            <h2
              id="profile-modal-title"
              className="mt-2.5 text-xl font-bold text-ink"
            >
              Personnalise tes Freebies
            </h2>
            <p className="mt-0.5 text-xs text-muted">
              Type de peau, goûts, quartier : tu ne vois que ce qui t&apos;intéresse vraiment.
            </p>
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

        <div className="mt-5 space-y-5">
          {/* Quartier */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-muted mb-2">
              Ton quartier favori
            </label>
            <div className="grid grid-cols-3 gap-2">
              {NEIGHBORHOODS.map((n) => {
                const active = draft.neighborhood === n.id;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, neighborhood: n.id }))}
                    className={`cursor-pointer rounded-xl px-3 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-cobalt text-white"
                        : "bg-canvas text-ink hover:bg-blush"
                    }`}
                  >
                    {n.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Type de peau */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-muted mb-2">
              Type de peau (pour les échantillons soin)
            </label>
            <div className="flex flex-wrap gap-2">
              {SKIN_TYPES.map((skin) => {
                const active = draft.skinType === skin;
                return (
                  <button
                    key={skin}
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, skinType: skin }))}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-cobalt text-white"
                        : "bg-canvas text-ink hover:bg-blush"
                    }`}
                  >
                    {skin}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Goûts / Centres d'intérêt */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-muted mb-2">
              Tes goûts &amp; envies
            </label>
            <div className="flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map((tag) => {
                const active = draft.interests.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleInterest(tag)}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-blush text-magenta ring-1 ring-magenta"
                        : "bg-canvas text-ink hover:bg-blush/60"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rayon max */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold uppercase tracking-wide text-muted">
                Distance max à pied
              </label>
              <span className="font-mono text-xs font-bold text-cobalt">
                {draft.maxDistanceMeters >= 1000
                  ? `${(draft.maxDistanceMeters / 1000).toFixed(1).replace(".", ",")} km`
                  : `${draft.maxDistanceMeters} m`}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[500, 1000, 2000].map((dist) => (
                <button
                  key={dist}
                  type="button"
                  onClick={() =>
                    setDraft((p) => ({ ...p, maxDistanceMeters: dist }))
                  }
                  className={`cursor-pointer rounded-xl py-2 font-mono text-xs font-semibold transition ${
                    draft.maxDistanceMeters === dist
                      ? "bg-cobalt text-white"
                      : "bg-canvas text-ink hover:bg-blush"
                  }`}
                >
                  {dist >= 1000 ? `${dist / 1000} km` : `${dist} m`}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full px-4 py-2.5 text-xs font-semibold text-muted hover:text-ink"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="cursor-pointer rounded-full bg-cobalt px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-cobalt-dark"
          >
            Appliquer mon profil
          </button>
        </div>
      </form>
    </div>
  );
}
