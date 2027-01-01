// src/lib/booking.ts
import { format, addDays } from "date-fns";

// ═══════════════════════════════════════════════════════════
// TIPOS
// ═══════════════════════════════════════════════════════════
export interface DaySchedule {
  open: string;
  close: string;
  breaks?: [string, string][];
  closed?: boolean;
}

export interface WeeklySchedule {
  monday: DaySchedule;
  tuesday: DaySchedule;
  wednesday: DaySchedule;
  thursday: DaySchedule;
  friday: DaySchedule;
  saturday: DaySchedule;
  sunday: DaySchedule;
}

export interface ExistingBooking {
  id: string;
  date: string;
  time: string;
  serviceId: string;
  duration: number;
}

export interface BookingConfig {
  businessSlug: string;
  schedule: WeeklySchedule;
  slotDuration: number;
  maxAdvanceDays: number;
  bookings: ExistingBooking[];
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface BookingDraft {
  serviceId?: string;
  serviceName?: string;
  servicePrice?: number;
  serviceDuration?: number;
  date?: string;
  time?: string;
  clientName?: string;
  clientPhone?: string;
  clientNotes?: string;
}

// ═══════════════════════════════════════════════════════════
// CONFIGURACIÓN DE HORARIOS (por slug de negocio)
// ═══════════════════════════════════════════════════════════
const STANDARD_WEEK: WeeklySchedule = {
  monday:    { open: "09:00", close: "18:00", breaks: [["13:00", "14:00"]] },
  tuesday:   { open: "09:00", close: "18:00", breaks: [["13:00", "14:00"]] },
  wednesday: { open: "09:00", close: "18:00", breaks: [["13:00", "14:00"]] },
  thursday:  { open: "09:00", close: "18:00", breaks: [["13:00", "14:00"]] },
  friday:    { open: "09:00", close: "18:00", breaks: [["13:00", "14:00"]] },
  saturday:  { open: "10:00", close: "14:00" },
  sunday:    { open: "00:00", close: "00:00", closed: true },
};

export const BOOKING_CONFIGS: Record<string, BookingConfig> = {
  "spa-malabo": {
    businessSlug: "spa-malabo",
    schedule: STANDARD_WEEK,
    slotDuration: 30,
    maxAdvanceDays: 30,
    bookings: [
      { id: "b1", date: "2026-11-05", time: "10:00", serviceId: "sm1", duration: 60 },
      { id: "b2", date: "2026-11-05", time: "12:00", serviceId: "sm2", duration: 90 },
      { id: "b3", date: "2026-11-06", time: "09:00", serviceId: "sm3", duration: 60 },
    ],
  },
  "barberia-el-rey": {
    businessSlug: "barberia-el-rey",
    schedule: { ...STANDARD_WEEK, monday: { open: "10:00", close: "20:00" } },
    slotDuration: 30,
    maxAdvanceDays: 15,
    bookings: [
      { id: "b5", date: "2026-11-05", time: "15:00", serviceId: "br1", duration: 30 },
      { id: "b6", date: "2026-11-05", time: "16:00", serviceId: "br2", duration: 30 },
    ],
  },
  "estilo-bata": {
    businessSlug: "estilo-bata",
    schedule: STANDARD_WEEK,
    slotDuration: 60,
    maxAdvanceDays: 30,
    bookings: [],
  },
  "clinica-bioko": {
    businessSlug: "clinica-bioko",
    schedule: { ...STANDARD_WEEK, saturday: { open: "00:00", close: "00:00", closed: true } },
    slotDuration: 30,
    maxAdvanceDays: 60,
    bookings: [
      { id: "b7", date: "2026-11-05", time: "09:00", serviceId: "cb1", duration: 30 },
    ],
  },
  "gimnasio-fitness-malabo": {
    businessSlug: "gimnasio-fitness-malabo",
    schedule: STANDARD_WEEK,
    slotDuration: 60,
    maxAdvanceDays: 30,
    bookings: [],
  },
};

// ═══════════════════════════════════════════════════════════
// UTILIDADES
// ═══════════════════════════════════════════════════════════
const DAY_KEYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"] as const;

export function getDaySchedule(date: Date, schedule: WeeklySchedule): DaySchedule | null {
  const key = DAY_KEYS[date.getDay()];
  const day = schedule[key];
  return !day || day.closed ? null : day;
}

function toMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function fromMinutes(min: number): string {
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

export function generateSlots(
  date: Date,
  day: DaySchedule,
  slotDuration: number,
  existingBookings: ExistingBooking[],
  serviceDuration: number
): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const open = toMinutes(day.open);
  const close = toMinutes(day.close);
  const dayBookings = existingBookings.filter((b) => b.date === format(date, "yyyy-MM-dd"));

  for (let t = open; t + serviceDuration <= close; t += slotDuration) {
    const slotStart = t;
    const slotEnd = t + serviceDuration;
    const inBreak = (day.breaks || []).some(
      ([bs, be]) => slotStart < toMinutes(be) && slotEnd > toMinutes(bs)
    );
    if (inBreak) continue;

    const occupied = dayBookings.some((b) => {
      const bStart = toMinutes(b.time);
      return slotStart < bStart + b.duration && slotEnd > bStart;
    });

    const time=fromMinutes(slotStart);
    const startsAt=new Date(format(date,"yyyy-MM-dd")+"T"+time+":00+01:00").getTime();
    slots.push({ time, available: !occupied && startsAt > Date.now() });
  }
  return slots;
}

/** Genera los próximos días abiertos a partir de hoy */
export function getAvailableDays(config: BookingConfig, max = 14): Date[] {
  const parts=new Intl.DateTimeFormat("en-CA",{timeZone:"Africa/Malabo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
  const part=(key:string)=>Number(parts.find(p=>p.type===key)?.value);
  const today=new Date(part("year"),part("month")-1,part("day"));
  const days: Date[] = [];
  for (let i = 0; i < config.maxAdvanceDays && days.length < max; i++) {
    const d = addDays(today, i);
    if (getDaySchedule(d, config.schedule)) days.push(d);
  }
  return days;
}
/** Demo defaults apply until a business supplies its own schedule. */
export function getBookingConfig(businessSlug: string): BookingConfig {
  return BOOKING_CONFIGS[businessSlug] ?? { businessSlug, schedule: STANDARD_WEEK, slotDuration: 30, maxAdvanceDays: 30, bookings: [] };
}
