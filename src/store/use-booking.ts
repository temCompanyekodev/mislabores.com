// src/store/use-booking.ts
import { create } from "zustand";
import type { BookingDraft } from "@/lib/booking";

type Step = "service" | "datetime" | "form" | "summary" | "success";

interface BookingStore {
  step: Step;
  draft: BookingDraft;
  setStep: (step: Step) => void;
  setDraft: (patch: Partial<BookingDraft>) => void;
  reset: () => void;
}

export const useBooking = create<BookingStore>((set) => ({
  step: "service",
  draft: {},
  setStep: (step) => set({ step }),
  setDraft: (patch) => set((s) => ({ draft: { ...s.draft, ...patch } })),
  reset: () => set({ step: "service", draft: {} }),
}));