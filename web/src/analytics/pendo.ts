import type { NewTrip } from "../api/trips";

// Pendo Track Events. The Pendo agent attaches the visitor and account to every event,
// so the properties here never include them, or any name, email, or password.
export type TrackProperties = Record<string, string | number | boolean | string[]>;

declare global {
  interface Window {
    pendo?: { track: (eventName: string, properties?: TrackProperties) => void };
  }
}

/** Sends a Pendo Track Event. Does nothing when the Pendo agent isn't loaded, and never throws. */
export function trackEvent(eventName: string, properties: TrackProperties): void {
  try {
    window.pendo?.track(eventName, properties);
  } catch {
    // Tracking must never break the app.
  }
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Days from the first date to the second, for "YYYY-MM-DD" dates. */
function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS);
}

/** Today's local date as "YYYY-MM-DD". */
function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

/** Party size, trip length, and booking lead time of a trip, as Track Event properties. */
export function tripProperties(trip: NewTrip): TrackProperties {
  return {
    travelers: trip.travelers,
    // Counts both the start and end days, so a trip that starts and ends on the same day is 1 day long.
    tripLengthDays: daysBetween(trip.startDate, trip.endDate) + 1,
    daysUntilStart: daysBetween(today(), trip.startDate),
  };
}
