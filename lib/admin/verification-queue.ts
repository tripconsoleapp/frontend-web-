"use client";

/**
 * Admin Panel — Operator and Coordinator verification queue.
 *
 * Report §3.3: registration → application received → admin review →
 * document verification → approved or rejected. Registration alone is
 * never verification: every application starts as "pending".
 *
 * Demo data: the seed applications below are fictional and labelled as
 * demo in the UI. Decisions persist in localStorage for this browser and
 * every decision writes an audit-log entry with the admin's reason.
 *
 * TODO(backend): load applications from the Operator and Coordinator
 * onboarding records, and send decisions to an admin endpoint that
 * updates the applicant's verification level and writes the audit entry
 * in the same transaction.
 */

import { createBrowserStore, useIsClient } from "./browser-store";
import { appendAuditEntry } from "./audit-log";
import type { AdminSession } from "./session";

export type ApplicantType = "OPERATOR" | "COORDINATOR";
export type ApplicationStatus = "pending" | "info_requested" | "approved" | "rejected";

export const APPLICANT_TYPE_LABEL: Record<ApplicantType, string> = {
  OPERATOR: "Operator",
  COORDINATOR: "Field Coordinator",
};

export const APPLICATION_STATUS_LABEL: Record<ApplicationStatus, string> = {
  pending: "Pending review",
  info_requested: "Info requested",
  approved: "Approved",
  rejected: "Rejected",
};

export const APPLICATION_STATUS_CLASS: Record<ApplicationStatus, string> = {
  pending: "bg-orange/10 text-orange",
  info_requested: "bg-navy/10 text-navy",
  approved: "bg-mint text-navy",
  rejected: "bg-red-50 text-red-700",
};

export interface SubmittedDocument {
  name: string;
  /** The admin ticks each document as checked before approving. */
  required: boolean;
}

export interface VerificationDecision {
  status: Exclude<ApplicationStatus, "pending">;
  byId: string;
  byName: string;
  at: string;
  reason: string;
}

export interface VerificationApplication {
  id: string;
  applicantType: ApplicantType;
  /** Business name for an Operator, person's name for a Coordinator. */
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  city: string;
  /** Operator: service categories. Coordinator: languages / regions. */
  categories: string[];
  submittedAt: string;
  documents: SubmittedDocument[];
  status: ApplicationStatus;
  decisions: VerificationDecision[];
}

const OPERATOR_DOCS: SubmittedDocument[] = [
  { name: "Business registration certificate", required: true },
  { name: "GST certificate", required: true },
  { name: "Owner ID proof", required: true },
  { name: "Bank account proof", required: true },
];

const VEHICLE_DOCS: SubmittedDocument[] = [
  ...OPERATOR_DOCS,
  { name: "Vehicle registration (RC)", required: true },
  { name: "Vehicle insurance", required: true },
  { name: "Tourist permit", required: false },
];

const COORDINATOR_DOCS: SubmittedDocument[] = [
  { name: "Government ID proof", required: true },
  { name: "Address proof", required: true },
  { name: "Police clearance certificate", required: true },
  { name: "First-aid certificate", required: false },
];

const SEED: VerificationApplication[] = [
  {
    id: "app-op-001", applicantType: "OPERATOR", name: "Malabar Coaches (Demo)", contactPerson: "Rafeeq K.",
    phone: "90000 10001", email: "malabar-coaches@demo.local", city: "Kozhikode", categories: ["Vehicle"],
    submittedAt: "2026-12-12T09:20:00.000Z", documents: VEHICLE_DOCS, status: "pending", decisions: [],
  },
  {
    id: "app-op-002", applicantType: "OPERATOR", name: "Lakeview Homestays (Demo)", contactPerson: "Anitha J.",
    phone: "90000 10002", email: "lakeview@demo.local", city: "Kumarakom", categories: ["Hotel"],
    submittedAt: "2026-12-13T14:05:00.000Z", documents: OPERATOR_DOCS, status: "pending", decisions: [],
  },
  {
    id: "app-op-003", applicantType: "OPERATOR", name: "Spice Route Kitchen (Demo)", contactPerson: "Joseph M.",
    phone: "90000 10003", email: "spiceroute@demo.local", city: "Kochi", categories: ["Restaurant"],
    submittedAt: "2026-12-14T08:40:00.000Z", documents: OPERATOR_DOCS, status: "pending", decisions: [],
  },
  {
    id: "app-op-004", applicantType: "OPERATOR", name: "Highrange Travels (Demo)", contactPerson: "Biju P.",
    phone: "90000 10004", email: "highrange@demo.local", city: "Munnar", categories: ["Vehicle", "Hotel"],
    submittedAt: "2026-12-10T11:15:00.000Z", documents: VEHICLE_DOCS, status: "info_requested",
    decisions: [{ status: "info_requested", byId: "demo-admin-provider", byName: "Provider Manager (Demo)", at: "2026-12-11T10:00:00.000Z", reason: "Vehicle insurance copy is unreadable; please upload a clearer scan." }],
  },
  {
    id: "app-co-001", applicantType: "COORDINATOR", name: "Arun Mohan (Demo)", contactPerson: "Arun Mohan",
    phone: "90000 20001", email: "arun.coord@demo.local", city: "Thrissur", categories: ["Malayalam", "English", "Central Kerala"],
    submittedAt: "2026-12-13T07:30:00.000Z", documents: COORDINATOR_DOCS, status: "pending", decisions: [],
  },
  {
    id: "app-co-002", applicantType: "COORDINATOR", name: "Fathima Nazar (Demo)", contactPerson: "Fathima Nazar",
    phone: "90000 20002", email: "fathima.coord@demo.local", city: "Kannur", categories: ["Malayalam", "Hindi", "North Kerala"],
    submittedAt: "2026-12-14T12:10:00.000Z", documents: COORDINATOR_DOCS, status: "pending", decisions: [],
  },
  {
    id: "app-co-003", applicantType: "COORDINATOR", name: "Vishnu Raj (Demo)", contactPerson: "Vishnu Raj",
    phone: "90000 20003", email: "vishnu.coord@demo.local", city: "Thiruvananthapuram", categories: ["Malayalam", "Tamil", "South Kerala"],
    submittedAt: "2026-12-08T16:45:00.000Z", documents: COORDINATOR_DOCS, status: "approved",
    decisions: [{ status: "approved", byId: "demo-admin-provider", byName: "Provider Manager (Demo)", at: "2026-12-09T09:30:00.000Z", reason: "All required documents checked." }],
  },
];

const store = createBrowserStore<VerificationApplication[]>({ key: "tripconsole:admin-verification-queue", storage: "local", fallback: SEED });
const read = store.get;
const write = store.set;

export function isOpen(app: VerificationApplication) {
  return app.status === "pending" || app.status === "info_requested";
}

/**
 * Records a decision. Approving requires every required document to be
 * marked as checked by the caller; every decision requires a reason.
 * Throws on a rule violation so the UI can never skip them.
 */
export function decideApplication(
  session: AdminSession,
  appId: string,
  status: VerificationDecision["status"],
  reason: string,
  checkedDocuments: string[]
): VerificationApplication[] {
  const apps = read();
  const app = apps.find((a) => a.id === appId);
  if (!app) throw new Error("Application not found.");
  if (!isOpen(app)) throw new Error("This application has already been decided.");
  if (!reason.trim()) throw new Error("A reason is required.");
  if (status === "approved") {
    const missing = app.documents.filter((d) => d.required && !checkedDocuments.includes(d.name));
    if (missing.length > 0) throw new Error(`Check every required document first: ${missing.map((d) => d.name).join(", ")}.`);
  }

  const decision: VerificationDecision = { status, byId: session.id, byName: session.name, at: new Date().toISOString(), reason: reason.trim() };
  const next = apps.map((a) => (a.id === appId ? { ...a, status, decisions: [...a.decisions, decision] } : a));
  write(next);
  appendAuditEntry({
    actorId: session.id,
    actorName: session.name,
    actorRoles: session.roles,
    action: status === "approved" ? "verification.approve" : status === "rejected" ? "verification.reject" : "verification.request_info",
    target: `${APPLICANT_TYPE_LABEL[app.applicantType]} application: ${app.name}`,
    reason: reason.trim(),
  });
  return next;
}

export function useVerificationQueue() {
  const apps = store.useValue();
  const loaded = useIsClient();
  return { apps, loaded };
}
