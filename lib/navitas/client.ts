/**
 * Navitas client abstraction.
 *
 * The UI talks only to the `NavitasClient` interface. Today the demo client
 * is used. When Navitas provides an official API/SDK and authorised
 * credentials, implement `createLiveNavitasClient` against that documentation
 * (server-side, via route handlers, so secrets never reach the browser) and
 * switch `getNavitasClient` over. No real patient data is handled by the demo.
 */

export type PatientProfile = { firstName: string; lastName: string; email: string; phone: string };
export type Slot = { id: string; date: string; time: string; available: boolean };
export type AppointmentType = { id: string; label: string; minutes: number };
export type Appointment = { reference: string; slot: Slot; type: AppointmentType; patient: PatientProfile; reason?: string };

export interface NavitasClient {
  readonly isDemo: boolean;
  register(profile: PatientProfile, password: string): Promise<PatientProfile>;
  login(email: string, password: string): Promise<PatientProfile>;
  listAppointmentTypes(): Promise<AppointmentType[]>;
  listSlots(fromDate: Date, days: number): Promise<Slot[]>;
  book(input: { slotId: string; typeId: string; patient: PatientProfile; reason?: string }): Promise<Appointment>;
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const APPOINTMENT_TYPES: AppointmentType[] = [
  { id: "gp", label: "General consultation", minutes: 15 },
  { id: "follow", label: "Follow-up visit", minutes: 15 },
  { id: "chronic", label: "Chronic medication review (sample)", minutes: 20 },
];

const TIMES = ["08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "13:30", "14:00", "14:30", "15:00", "15:30"];

/** Deterministic pseudo-random availability so the demo looks realistic but is not real. */
function isAvailable(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return h % 3 !== 0;
}

function toISODate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function createDemoNavitasClient(): NavitasClient {
  // In-memory only. Nothing is persisted or transmitted.
  let slotsCache: Slot[] = [];
  return {
    isDemo: true,
    async register(profile) {
      await wait(700);
      return profile;
    },
    async login(email) {
      await wait(600);
      return { firstName: "Demo", lastName: "Patient", email, phone: "000 000 0000" };
    },
    async listAppointmentTypes() {
      await wait(150);
      return APPOINTMENT_TYPES;
    },
    async listSlots(fromDate, days) {
      await wait(400);
      const slots: Slot[] = [];
      const d = new Date(fromDate);
      let added = 0;
      while (added < days) {
        d.setDate(d.getDate() + 1);
        if (d.getDay() === 0) continue; // sample data: no Sunday slots
        const date = toISODate(d);
        const times = d.getDay() === 6 ? TIMES.slice(0, 5) : TIMES;
        for (const time of times) slots.push({ id: `${date}T${time}`, date, time, available: isAvailable(date + time) });
        added++;
      }
      slotsCache = slots;
      return slots;
    },
    async book({ slotId, typeId, patient, reason }) {
      await wait(900);
      const slot = slotsCache.find((s) => s.id === slotId);
      const type = APPOINTMENT_TYPES.find((t) => t.id === typeId);
      if (!slot || !type) throw new Error("Selected slot is no longer available.");
      const reference = "DEMO-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      return { reference, slot, type, patient, reason };
    },
  };
}

export function getNavitasClient(): NavitasClient {
  // Live client intentionally not implemented until Navitas supplies
  // authorised integration documentation and credentials for this practice.
  return createDemoNavitasClient();
}
