"use client";
import { useSyncExternalStore } from "react";
import { BUSINESSES } from "@/data/db";
import type { Business } from "@/lib/types";

export type Payment = { id: string; amount: number; date: string };
export type Client = {
  business: Business;
  contact: string;
  monthlyFee: number;
  nextDue: string;
  active: boolean;
  payments: Payment[];
};
export type ClientDatabase = { version: 1; clients: Client[] };
const key = "mis-labores-clientes-v1";
const event = "mis-labores-clientes-change";
const day = 86400000;
export function dateOffset(days: number, base = new Date()) {
  return new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate()) + days * day).toISOString().slice(0, 10);
}
function seed(): ClientDatabase {
  return { version: 1, clients: BUSINESSES.map((business, i) => ({
    business, contact: "", monthlyFee: 2000, active: true,
    nextDue: dateOffset([20, 3, -2, 12, 0, 25][i % 6]),
    payments: i % 6 === 0 || i % 6 === 3 ? [{ id: "seed-" + i, amount: 2000, date: dateOffset(-10) }] : []
  })) };
}
let snapshot: ClientDatabase | undefined;
function getSnapshot() {
  if (!snapshot) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) as ClientDatabase : null;
      snapshot = parsed?.version === 1 && Array.isArray(parsed.clients) ? parsed : seed();
    } catch { snapshot = seed(); }
  }
  return snapshot;
}
const serverSnapshot: ClientDatabase | null = null;
function subscribe(listener: () => void) {
  const sync = () => { snapshot = undefined; listener(); };
  window.addEventListener(event, listener);
  window.addEventListener("storage", sync);
  return () => { window.removeEventListener(event, listener); window.removeEventListener("storage", sync); };
}
export function useClientDatabase() {
  return useSyncExternalStore(subscribe, getSnapshot, () => serverSnapshot);
}
export function updateClients(update: (clients: Client[]) => Client[]) {
  const current = getSnapshot();
  snapshot = { version: 1, clients: update(current.clients) };
  localStorage.setItem(key, JSON.stringify(snapshot));
  window.dispatchEvent(new Event(event));
}
export function clientStatus(client: Client, today = dateOffset(0)) {
  if (!client.active) return "paused" as const;
  if (client.nextDue < today) return "overdue" as const;
  if (client.nextDue <= dateOffset(7, new Date(today + "T00:00:00Z"))) return "soon" as const;
  return "current" as const;
}
export function registerPayment(slug: string, amount: number) {
  if (!Number.isFinite(amount) || amount <= 0) return;
  updateClients(clients => clients.map(c => {
    if (c.business.slug !== slug) return c;
    const due = c.nextDue < dateOffset(0) ? dateOffset(0) : c.nextDue;
    const next = new Date(due + "T00:00:00Z");
    const originalDay = next.getUTCDate();
    next.setUTCDate(1);
    next.setUTCMonth(next.getUTCMonth() + 1);
    const last = new Date(Date.UTC(next.getUTCFullYear(), next.getUTCMonth() + 1, 0)).getUTCDate();
    next.setUTCDate(Math.min(originalDay, last));
    return { ...c, nextDue: next.toISOString().slice(0, 10), payments: [
      { id: crypto.randomUUID(), amount, date: dateOffset(0) }, ...c.payments
    ] };
  }));
}
