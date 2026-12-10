import { useEffect, useState } from "react";
import type { EventCategory } from "@/data/events";

export interface TicketSnapshot {
  id: string;
  title: string;
  cat: EventCategory;
  code: string;
  img?: string;
  alt: string;
  what: string;
  when: string;
  dateISO?: string;
  where: string;
  wait: number;
  savedAt: number;
}

export interface AlertSnapshot {
  id: string;
  title: string;
  cat: EventCategory;
  opens: string;
  dow: string;
  day: number;
  month: string;
  savedAt: number;
}

export interface FreebiesStore {
  pseudo: string | null;
  tickets: TicketSnapshot[];
  alerts: AlertSnapshot[];
  favs: string[];
}

const PSEUDO_KEY = "freebies.pseudo";
const TICKETS_KEY = "freebies.tickets";
const ALERTS_KEY = "freebies.alerts";
const FAVS_KEY = "freebies.favs";
export const VISITOR_BUCKET = "";

type BucketMap<T> = Record<string, T[]>;

function readJson<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  announce();
}

function announce() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("freebies:store"));
}

export function bucketKey(pseudo: string | null): string {
  const trimmed = pseudo?.trim();
  return trimmed ? trimmed : VISITOR_BUCKET;
}

export function readStore(): FreebiesStore {
  const pseudo = typeof window === "undefined" ? null : window.localStorage.getItem(PSEUDO_KEY);
  const key = bucketKey(pseudo);
  return {
    pseudo: bucketKey(pseudo) === VISITOR_BUCKET ? null : key,
    tickets: readJson<BucketMap<TicketSnapshot>>(TICKETS_KEY)?.[key] ?? [],
    alerts: readJson<BucketMap<AlertSnapshot>>(ALERTS_KEY)?.[key] ?? [],
    favs: readJson<BucketMap<string>>(FAVS_KEY)?.[key] ?? [],
  };
}

export function useFreebiesStore(): FreebiesStore {
  const [store, setStore] = useState<FreebiesStore>(() => readStore());

  useEffect(() => {
    const sync = () => setStore(readStore());
    sync();
    window.addEventListener("freebies:store", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("freebies:store", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return store;
}

function mergeIntoBucket<T extends { id: string }>(map: BucketMap<T>, target: string): BucketMap<T> {
  const next: BucketMap<T> = { ...map };
  const migrated = next[VISITOR_BUCKET] ?? [];
  if (migrated.length) {
    const seen = new Set((next[target] ?? []).map((item) => item.id));
    next[target] = [...(next[target] ?? []), ...migrated.filter((item) => !seen.has(item.id))];
    delete next[VISITOR_BUCKET];
  }
  return next;
}

export function savePseudo(raw: string) {
  if (typeof window === "undefined") return;
  const pseudo = raw.trim().slice(0, 24);
  if (!pseudo) return;
  const oldKey = bucketKey(window.localStorage.getItem(PSEUDO_KEY));
  if (oldKey !== pseudo) {
    const tickets = readJson<BucketMap<TicketSnapshot>>(TICKETS_KEY) ?? {};
    writeJson(TICKETS_KEY, mergeIntoBucket(tickets, pseudo));
    const alerts = readJson<BucketMap<AlertSnapshot>>(ALERTS_KEY) ?? {};
    writeJson(ALERTS_KEY, mergeIntoBucket(alerts, pseudo));
    const favs = readJson<BucketMap<string>>(FAVS_KEY) ?? {};
    const migratedFavs = [...new Set([...(favs[pseudo] ?? []), ...(favs[VISITOR_BUCKET] ?? [])])];
    delete favs[VISITOR_BUCKET];
    writeJson(FAVS_KEY, { ...favs, [pseudo]: migratedFavs });
  }
  window.localStorage.setItem(PSEUDO_KEY, pseudo);
  announce();
}

export function toggleTicket(source: Omit<TicketSnapshot, "savedAt">) {
  if (typeof window === "undefined") return;
  const key = bucketKey(window.localStorage.getItem(PSEUDO_KEY));
  const map = readJson<BucketMap<TicketSnapshot>>(TICKETS_KEY) ?? {};
  const current = map[key] ?? [];
  map[key] = current.some((ticket) => ticket.id === source.id)
    ? current.filter((ticket) => ticket.id !== source.id)
    : [...current, { ...source, savedAt: Date.now() }];
  writeJson(TICKETS_KEY, map);
}

export function removeTicket(id: string) {
  if (typeof window === "undefined") return;
  const key = bucketKey(window.localStorage.getItem(PSEUDO_KEY));
  const map = readJson<BucketMap<TicketSnapshot>>(TICKETS_KEY) ?? {};
  map[key] = (map[key] ?? []).filter((ticket) => ticket.id !== id);
  writeJson(TICKETS_KEY, map);
}

export function toggleFavorite(id: string) {
  if (typeof window === "undefined") return;
  const key = bucketKey(window.localStorage.getItem(PSEUDO_KEY));
  const map = readJson<BucketMap<string>>(FAVS_KEY) ?? {};
  const current = map[key] ?? [];
  map[key] = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
  writeJson(FAVS_KEY, map);
}

export function toggleAlert(source: Omit<AlertSnapshot, "savedAt">) {
  if (typeof window === "undefined") return;
  const key = bucketKey(window.localStorage.getItem(PSEUDO_KEY));
  const map = readJson<BucketMap<AlertSnapshot>>(ALERTS_KEY) ?? {};
  const current = map[key] ?? [];
  map[key] = current.some((alert) => alert.id === source.id)
    ? current.filter((alert) => alert.id !== source.id)
    : [...current, { ...source, savedAt: Date.now() }];
  writeJson(ALERTS_KEY, map);
}