"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { useAuth } from "@/lib/auth-context";
import {
  getBasicsSummary,
  getDestinationsSummary,
  getTripRecord,
  peekActiveTripId,
} from "@/lib/listing-draft";
import { saveDraftTrip } from "@/lib/user-trips";

const STEPS = ["Basics", "Destinations", "Services", "Itinerary", "Review"];

export function CreateStepper({
  activeIndex,
  tripId,
}: {
  activeIndex: number;
  /** The `tripId` query param from a "Continue Setup" resume link (see
   *  getTripActionHref in lib/mock-trips.ts) — threaded down from each
   *  step's page.tsx via its `searchParams` prop rather than read with
   *  the useSearchParams() hook here, to avoid requiring a Suspense
   *  boundary around every builder step for this one edge case. Absent
   *  for every normal in-wizard navigation. */
  tripId?: string;
}) {
  const shouldReduce = useReducedMotion();
  const { status, user } = useAuth();

  const activeTripId = peekActiveTripId();
  const tripUnavailable = !!tripId && activeTripId !== tripId;

  // Autosaves the in-progress trip into the organizer's own trip list on
  // every step of the builder (mount) and again right as they navigate
  // away (unmount, which catches the latest field values typed on this
  // step) — see lib/user-trips.ts. CreateStepper is the one component
  // mounted on every real builder step (Basics, Destinations, Services,
  // Review), so this is the single shared sync point rather than
  // duplicating the same effect on each page.
  //
  // Skipped entirely while `tripUnavailable` — the requested trip's
  // session data isn't loaded in this browser tab, so saving here would
  // silently create a second, unrelated draft under a new id rather than
  // resuming the one the organizer asked for. The banner below explains
  // this instead; nothing is written until the organizer explicitly
  // starts a new trip or returns to an existing one.
  useEffect(() => {
    function sync() {
      if (tripUnavailable) return;
      if (status !== "authenticated" || !user) return;
      const basics = getBasicsSummary();
      if (!basics || !basics.tripName) return;
      const trip = getTripRecord();
      if (trip.status !== "draft") return;
      const destinations = getDestinationsSummary();
      saveDraftTrip(user.userId, {
        id: trip.id,
        name: basics.tripName,
        location: destinations?.routeLabel || "Route not set yet",
        startDate: basics.startDate,
        endDate: basics.endDate,
        travelers: basics.participantCount,
        stepIndex: activeIndex,
      });
    }
    sync();
    return sync;
  }, [activeIndex, status, user, tripUnavailable]);

  return (
    <div className="flex flex-col gap-4">
      {tripUnavailable && (
        <div className="flex items-start gap-3 rounded-xl border border-orange/30 bg-orange/5 p-4">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-orange" />
          <div className="flex flex-col gap-1">
            <p className="font-body text-sm font-semibold text-navy">
              We couldn&apos;t reopen that trip here
            </p>
            <p className="font-body text-sm text-text-grey">
              Its in-progress details aren&apos;t available in this browser — it may have
              been started on another device, or this tab&apos;s session was cleared.
              Nothing has been changed.
            </p>
            <div className="mt-1 flex gap-3">
              <Link href="/dashboard" className="font-body text-sm font-semibold text-navy underline">
                Back to Dashboard
              </Link>
              <Link href="/trips/new" className="font-body text-sm font-semibold text-navy underline">
                Start a New Trip
              </Link>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-col gap-2">
      <p className="font-body text-xs font-semibold uppercase tracking-wide text-text-grey">
        Trip Creation &middot; Step {activeIndex + 1} of {STEPS.length}
      </p>
      <div className="flex w-full items-center">
        {STEPS.map((step, index) => (
          <div
            key={step}
            className={cn("flex items-center", index < STEPS.length - 1 && "flex-1")}
          >
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-body text-xs font-semibold transition-colors duration-300",
                  index < activeIndex
                    ? "bg-orange text-white"
                    : index === activeIndex
                      ? "bg-orange text-white ring-4 ring-orange/15"
                      : "bg-navy/10 text-text-grey"
                )}
              >
                {index < activeIndex ? <Check size={13} /> : index + 1}
              </span>
              <span
                className={cn(
                  "whitespace-nowrap font-body text-xs font-medium transition-colors duration-300",
                  index === activeIndex ? "text-navy" : "text-text-grey/70"
                )}
              >
                {step}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <div className="relative mx-2 h-px flex-1 bg-navy/10">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-orange"
                  initial={{ width: 0 }}
                  animate={{ width: index < activeIndex ? "100%" : "0%" }}
                  transition={
                    shouldReduce
                      ? { duration: 0 }
                      : { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }
                  }
                />
              </div>
            )}
          </div>
        ))}
      </div>
      </div>
    </div>
  );
}
