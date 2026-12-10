"use client";

/**
 * Global Documents Center (sidebar "Documents Center" link) — an index
 * across the document-shaped functionality that already exists elsewhere
 * in the app, not a new document store. Nothing here invents an upload
 * flow, a file vault, or fabricated records: every section either reads
 * real, already-persisted session data through its existing lib module, or
 * is explicitly labeled as not yet available.
 *
 * - Trip Documents reuses the per-trip DocumentCenter
 *   (components/trips/documents/document-center.tsx, at
 *   /trips/:id/documents) for whichever trip is active in this browser
 *   tab right now — the only trip that component can actually resolve,
 *   since (like the rest of the Operations Hub) it matches against the
 *   single sessionStorage draft, not a backend lookup by id.
 * - Tickets and Hotel Bookings reuse lib/ksrtc-ticket-state.ts and
 *   lib/hotel-booking-state.ts, which already persist real confirmed
 *   bookings keyed independently of the single-draft limitation above, so
 *   every trip's/booking's own entry always resolves correctly.
 * - Pilgrimage documents and Identity documents have no equivalent
 *   document store yet (pilgrimage bookings are only ever looked up by a
 *   known booking id, never listed; identity info is a per-traveler
 *   idType/idNumber field, not an uploaded file) — both are labeled
 *   honestly rather than faked.
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  FileText,
  Landmark,
  Ticket as TicketIcon,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { formatCurrency, formatDateRange, type Trip } from "@/lib/mock-trips";
import { useAuth } from "@/lib/auth-context";
import { getTripsForUser } from "@/lib/user-trips";
import { peekActiveTripId } from "@/lib/listing-draft";
import { getAllMockTickets, getTicketLifecycleStatus } from "@/lib/ksrtc-ticket-state";
import type { MockKsrtcTicket } from "@/lib/ksrtc-ticket-api";
import { listMockBookings } from "@/lib/hotel-booking-state";
import type { MockBooking } from "@/lib/hotel-booking-api";

function SectionCard({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: typeof FileText;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-navy/10 bg-white p-6">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy/5 text-navy">
          <Icon size={18} />
        </span>
        <div>
          <h2 className="font-heading text-base font-semibold text-navy">{title}</h2>
          <p className="mt-0.5 font-body text-sm text-text-grey">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function EmptyRow({ message, actionHref, actionLabel }: { message: string; actionHref: string; actionLabel: string }) {
  return (
    <div className="flex flex-col items-start gap-2 rounded-xl bg-navy/[0.02] px-4 py-4">
      <p className="font-body text-sm text-text-grey">{message}</p>
      <Link href={actionHref} className="font-body text-sm font-semibold text-orange underline underline-offset-2">
        {actionLabel}
      </Link>
    </div>
  );
}

function UnavailableRow({ message }: { message: string }) {
  return (
    <div className="rounded-xl bg-navy/[0.02] px-4 py-4">
      <p className="font-body text-sm text-text-grey">{message}</p>
    </div>
  );
}

export function DocumentsCenter() {
  const { status, user } = useAuth();
  const [hydrated, setHydrated] = useState(false);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [activeTripId, setActiveTripId] = useState<string | null>(null);
  const [tickets, setTickets] = useState<MockKsrtcTicket[]>([]);
  const [hotelBookings, setHotelBookings] = useState<MockBooking[]>([]);

  useEffect(() => {
    setTrips(status === "authenticated" && user ? getTripsForUser(user) : []);
    setActiveTripId(peekActiveTripId());
    setTickets(getAllMockTickets());
    setHotelBookings(listMockBookings());
    setHydrated(true);
  }, [status, user]);

  const activeTrip = activeTripId ? trips.find((t) => t.id === activeTripId) ?? null : null;
  const recentTickets = tickets.slice(0, 3);
  const recentHotelBookings = hotelBookings.slice(0, 3);

  if (!hydrated) {
    return (
      <div className="flex flex-col gap-6">
        <div className="h-8 w-56 animate-pulse rounded-lg bg-navy/[0.04]" />
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-32 w-full animate-pulse rounded-2xl bg-navy/[0.04]" />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-bold text-navy">Documents Center</h1>
        <p className="mt-1 font-body text-sm text-text-grey">
          Everything generated from your trips, tickets, and bookings, in one place.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard
          icon={FileText}
          title="Trip Documents"
          description="Summaries, itinerary, cost and manifest reports generated from your current trip."
        >
          {activeTrip ? (
            <Link
              href={`/trips/${activeTrip.id}/documents`}
              className="flex items-center justify-between gap-3 rounded-xl border border-navy/10 px-4 py-3.5 transition-colors hover:bg-navy/[0.02]"
            >
              <div>
                <p className="font-body text-sm font-semibold text-navy">{activeTrip.name}</p>
                <p className="font-body text-xs text-text-grey">{activeTrip.location}</p>
              </div>
              <ArrowRight size={16} className="shrink-0 text-text-grey" />
            </Link>
          ) : (
            <EmptyRow
              message="Open one of your trips to generate and download its documents."
              actionHref="/trips"
              actionLabel="Go to My Trips"
            />
          )}
        </SectionCard>

        <SectionCard
          icon={TicketIcon}
          title="Travel Tickets & Booking Confirmations"
          description="Your KSRTC scheduled bus tickets."
        >
          {recentTickets.length > 0 ? (
            <div className="flex flex-col gap-2">
              {recentTickets.map((ticket) => (
                <Link
                  key={ticket.id}
                  href={`/tickets/${ticket.id}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-navy/10 px-4 py-3 transition-colors hover:bg-navy/[0.02]"
                >
                  <div className="min-w-0">
                    <p className="truncate font-body text-sm font-semibold text-navy">
                      {ticket.fromLabel} &rarr; {ticket.toLabel}
                    </p>
                    <p className="font-body text-xs text-text-grey">
                      {getTicketLifecycleStatus(ticket) === "cancelled" ? "Cancelled" : ticket.service.journeyDate}
                    </p>
                  </div>
                  <span className="shrink-0 font-body text-sm font-semibold text-navy">
                    {formatCurrency(ticket.fare.totalAmount)}
                  </span>
                </Link>
              ))}
              <Link href="/tickets" className="mt-1 font-body text-sm font-semibold text-orange underline underline-offset-2">
                View all tickets
              </Link>
            </div>
          ) : (
            <EmptyRow
              message="Scheduled KSRTC bus tickets you book will show up here."
              actionHref="/tickets/search"
              actionLabel="Book a ticket"
            />
          )}
        </SectionCard>

        <SectionCard
          icon={Building2}
          title="Hotel Booking Documents"
          description="Confirmed standalone hotel reservations."
        >
          {recentHotelBookings.length > 0 ? (
            <div className="flex flex-col gap-2">
              {recentHotelBookings.map((booking) => (
                <Link
                  key={booking.bookingReference}
                  href={`/book/hotel/booking/${encodeURIComponent(booking.bookingReference)}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-navy/10 px-4 py-3 transition-colors hover:bg-navy/[0.02]"
                >
                  <div className="min-w-0">
                    <p className="truncate font-body text-sm font-semibold text-navy">{booking.hotelName}</p>
                    <p className="font-body text-xs text-text-grey">{formatDateRange(booking.checkIn, booking.checkOut)}</p>
                  </div>
                  <span className="shrink-0 font-body text-sm font-semibold text-navy">
                    {formatCurrency(booking.pricing.totalAmount)}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyRow
              message="Confirmed standalone hotel bookings will show up here."
              actionHref="/book/hotel"
              actionLabel="Book a hotel"
            />
          )}
        </SectionCard>

        <SectionCard
          icon={Landmark}
          title="Pilgrimage-Related Documents"
          description="Departure and passenger details for pilgrimage programs you've joined."
        >
          <EmptyRow
            message="Pilgrimage booking documents aren't listed here yet — manage an existing booking from Pilgrimage Programs."
            actionHref="/pilgrimage"
            actionLabel="Go to Pilgrimage Programs"
          />
        </SectionCard>

        <SectionCard
          icon={BadgeCheck}
          title="Identity Documents"
          description="A personal document vault for ID proofs."
        >
          <UnavailableRow message="Not available yet in this build — traveler ID details are recorded per trip during passenger registration, not stored here." />
        </SectionCard>
      </div>

      <Link
        href="/trips"
        className={buttonVariants({ variant: "outline", className: "w-fit" })}
      >
        Browse all trips
      </Link>
    </div>
  );
}
