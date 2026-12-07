"use client";

import { useMemo, useState } from "react";
import {
  Map as MapIcon,
  List,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  Ticket,
} from "lucide-react";
import {
  CATEGORIES,
  ClaimRecord,
  DEFAULT_PROFILE,
  FREEBIES,
  FreebieCategory,
  FreebieItem,
  NEIGHBORHOODS,
  UserProfile,
  generateTicketCode,
  getProfileMatchReasons,
} from "@/data/freebies";
import { FreebiesLogo } from "./FreebiesLogo";
import { FreebieCard } from "./FreebieCard";
import { InteractiveMap } from "./InteractiveMap";
import { ClaimModal } from "./ClaimModal";
import { ProfileModal } from "./ProfileModal";
import { MyClaimsModal } from "./MyClaimsModal";
import { SolutionSection } from "./SolutionSection";

export function FreebiesApp() {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [activeCategory, setActiveCategory] = useState<FreebieCategory>("Tout");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyForMe, setOnlyForMe] = useState(false);
  const [mobileView, setMobileView] = useState<"list" | "map">("list");

  const [selectedId, setSelectedId] = useState<string | null>(
    "serum-hydratant-9e"
  );
  const [claims, setClaims] = useState<ClaimRecord[]>([]);
  const [stockAdjustments, setStockAdjustments] = useState<
    Record<string, number>
  >({});

  const [modalItem, setModalItem] = useState<FreebieItem | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [claimsOpen, setClaimsOpen] = useState(false);

  const itemsWithAdjustedStock = useMemo(() => {
    return FREEBIES.map((item) => ({
      ...item,
      remainingStock: Math.max(
        0,
        item.remainingStock + (stockAdjustments[item.id] ?? 0)
      ),
    }));
  }, [stockAdjustments]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return itemsWithAdjustedStock
      .filter((item) => item.neighborhood === profile.neighborhood)
      .filter((item) => item.distanceMeters <= profile.maxDistanceMeters)
      .filter((item) =>
        activeCategory === "Tout" ? true : item.category === activeCategory
      )
      .filter((item) => {
        if (!query) return true;
        return (
          item.title.toLowerCase().includes(query) ||
          item.brand.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
        );
      })
      .filter((item) => {
        if (!onlyForMe) return true;
        return getProfileMatchReasons(item, profile).length > 0;
      })
      .sort((a, b) => a.distanceMeters - b.distanceMeters);
  }, [itemsWithAdjustedStock, profile, activeCategory, searchQuery, onlyForMe]);

  const claimedIds = useMemo(
    () => new Set(claims.map((c) => c.freebieId)),
    [claims]
  );

  const activeNeighborhood =
    NEIGHBORHOODS.find((n) => n.id === profile.neighborhood) ??
    NEIGHBORHOODS[0];

  const handleConfirmClaim = (item: FreebieItem) => {
    if (claimedIds.has(item.id)) return;
    const newClaim: ClaimRecord = {
      freebieId: item.id,
      ticketCode: generateTicketCode(item.id),
      claimedAt: new Date().toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: "active",
    };
    setClaims((prev) => [newClaim, ...prev]);
    setStockAdjustments((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) - 1,
    }));
  };

  const handleCancelClaim = (freebieId: string) => {
    if (!claimedIds.has(freebieId)) return;
    setClaims((prev) => prev.filter((c) => c.freebieId !== freebieId));
    setStockAdjustments((prev) => ({
      ...prev,
      [freebieId]: (prev[freebieId] ?? 0) + 1,
    }));
  };

  const currentModalClaim = modalItem
    ? claims.find((c) => c.freebieId === modalItem.id) ?? null
    : null;

  const currentModalItem = modalItem
    ? itemsWithAdjustedStock.find((i) => i.id === modalItem.id) ?? modalItem
    : null;

  return (
    <div className="flex min-h-screen flex-col">
      {/* Top App Header */}
      <header className="sticky top-0 z-40 border-b border-cobalt/10 bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 sm:gap-5">
            <FreebiesLogo size="md" />

            <div className="hidden sm:flex items-center gap-1 rounded-full bg-white p-1 shadow-xs border border-cobalt/10">
              {NEIGHBORHOODS.map((n) => {
                const active = profile.neighborhood === n.id;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      setProfile((p) => ({ ...p, neighborhood: n.id }));
                      const firstInHood = FREEBIES.find(
                        (f) => f.neighborhood === n.id
                      );
                      if (firstInHood) setSelectedId(firstInHood.id);
                    }}
                    className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                      active
                        ? "bg-cobalt text-white"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {n.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setProfileOpen(true)}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-xs border border-cobalt/15 transition hover:border-cobalt"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-magenta" />
              <span className="hidden xs:inline">Mon profil</span>
              <span className="rounded-full bg-blush px-2 py-0.5 text-[10px] font-bold text-magenta">
                {profile.skinType}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setClaimsOpen(true)}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-cobalt px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-cobalt-dark"
            >
              <Ticket className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Mes demandes</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 font-mono text-[11px] font-bold text-cobalt">
                {claims.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero / Search & Filter Controls */}
        <section className="mx-auto max-w-6xl px-4 pt-7 pb-5 sm:px-6 sm:pt-9">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-magenta">
                01 · LA CARTE EN DIRECT — {activeNeighborhood.label.toUpperCase()}
              </p>
              <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Tout ce qui est gratuit autour de toi, en ce moment.
              </h1>
            </div>

            {/* Mobile neighborhood selector */}
            <div className="flex sm:hidden items-center gap-1.5 overflow-x-auto pb-1">
              <MapPin className="h-4 w-4 shrink-0 text-cobalt" />
              {NEIGHBORHOODS.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() =>
                    setProfile((p) => ({ ...p, neighborhood: n.id }))
                  }
                  className={`cursor-pointer shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                    profile.neighborhood === n.id
                      ? "bg-cobalt text-white"
                      : "bg-white text-muted"
                  }`}
                >
                  {n.shortLabel}
                </button>
              ))}
            </div>

            {/* Search input */}
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Sérum, café, musée..."
                aria-label="Rechercher un freebie"
                className="w-full rounded-full border border-cobalt/15 bg-white py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-muted/70 focus:border-cobalt focus:outline-none"
              />
            </div>
          </div>

          {/* Category pills & Profile filter */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "bg-cobalt text-white shadow-xs"
                        : "bg-white text-ink hover:bg-blush"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setOnlyForMe((v) => !v)}
              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                onlyForMe
                  ? "bg-blush text-magenta ring-1 ring-magenta"
                  : "bg-white text-muted hover:text-ink"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Adapté à mon profil</span>
            </button>
          </div>

          {/* Mobile List / Map Switcher */}
          <div className="mt-4 grid grid-cols-2 gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileView("list")}
              className={`cursor-pointer inline-flex items-center justify-center gap-2 rounded-full py-2 text-xs font-semibold ${
                mobileView === "list"
                  ? "bg-cobalt text-white"
                  : "bg-white text-ink"
              }`}
            >
              <List className="h-4 w-4" />
              Liste ({filteredItems.length})
            </button>
            <button
              type="button"
              onClick={() => setMobileView("map")}
              className={`cursor-pointer inline-flex items-center justify-center gap-2 rounded-full py-2 text-xs font-semibold ${
                mobileView === "map"
                  ? "bg-cobalt text-white"
                  : "bg-white text-ink"
              }`}
            >
              <MapIcon className="h-4 w-4" />
              Carte en direct
            </button>
          </div>
        </section>

        {/* Main Interactive App Workspace: Feed + Live Map */}
        <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Freebies Feed */}
            <div
              className={`lg:col-span-7 space-y-3 ${
                mobileView === "map" ? "hidden lg:block" : "block"
              }`}
            >
              <div className="flex items-center justify-between px-1 text-xs text-muted">
                <span>
                  <strong className="text-ink">{filteredItems.length}</strong>{" "}
                  {filteredItems.length > 1 ? "bons plans gratuits" : "bon plan gratuit"}{" "}
                  dans {activeNeighborhood.label}
                </span>
                <a
                  href="#solution"
                  className="font-semibold text-cobalt hover:underline"
                >
                  Comment ça marche ?
                </a>
              </div>

              {filteredItems.length === 0 ? (
                <div className="rounded-[24px] bg-white p-8 text-center app-card-shadow">
                  <p className="text-base font-bold text-ink">
                    Aucun freebie trouvé avec ces critères
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Essaie d&apos;élargir ton rayon dans &laquo;&nbsp;Mon profil&nbsp;&raquo; ou de réinitialiser les filtres.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory("Tout");
                      setSearchQuery("");
                      setOnlyForMe(false);
                    }}
                    className="mt-4 cursor-pointer rounded-full bg-cobalt px-5 py-2 text-xs font-semibold text-white hover:bg-cobalt-dark"
                  >
                    Tout afficher
                  </button>
                </div>
              ) : (
                <div className="rounded-[28px] bg-white p-4 sm:p-5 space-y-3 app-card-shadow">
                  {filteredItems.map((item) => (
                    <FreebieCard
                      key={item.id}
                      item={item}
                      isSelected={selectedId === item.id}
                      isClaimed={claimedIds.has(item.id)}
                      matchReasons={getProfileMatchReasons(item, profile)}
                      onSelect={(id) => setSelectedId(id)}
                      onClaimClick={(clickedItem) => {
                        setSelectedId(clickedItem.id);
                        setModalItem(clickedItem);
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Interactive Phone-Style Live Map */}
            <div
              className={`lg:col-span-5 lg:sticky lg:top-20 ${
                mobileView === "list" ? "hidden lg:block" : "block"
              }`}
            >
              <InteractiveMap
                items={filteredItems}
                neighborhoodId={profile.neighborhood}
                selectedId={selectedId}
                claimedIds={claimedIds}
                maxDistanceMeters={profile.maxDistanceMeters}
                onSelect={(id) => setSelectedId(id)}
                onClaimClick={(clickedItem) => setModalItem(clickedItem)}
              />
            </div>
          </div>
        </section>

        {/* Presentation Pillars Section */}
        <SolutionSection />
      </main>

      <footer className="border-t border-cobalt/10 bg-white/70 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-muted sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <span className="font-brand text-xl font-bold text-cobalt">
              Freebies
            </span>
            <span>· La carte de tout ce qui est gratuit autour de toi</span>
          </div>
          <p>Demande explicite conforme Loi AGEC · Démo web interactive</p>
        </div>
      </footer>

      {/* Modals */}
      <ClaimModal
        item={currentModalItem}
        claim={currentModalClaim}
        onClose={() => setModalItem(null)}
        onConfirmClaim={handleConfirmClaim}
        onCancelClaim={handleCancelClaim}
      />

      <ProfileModal
        key={profileOpen ? "open" : "closed"}
        isOpen={profileOpen}
        profile={profile}
        onClose={() => setProfileOpen(false)}
        onSave={setProfile}
      />

      <MyClaimsModal
        isOpen={claimsOpen}
        claims={claims}
        items={itemsWithAdjustedStock}
        onClose={() => setClaimsOpen(false)}
        onOpenTicket={(item) => setModalItem(item)}
        onCancelClaim={handleCancelClaim}
      />
    </div>
  );
}
