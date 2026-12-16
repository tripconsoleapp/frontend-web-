"use client";

/**
 * Admin Panel — audit log.
 *
 * Every admin action that changes something (and every sign-in and
 * sign-out) is appended here. Entries are never edited or deleted from
 * the UI: the report's rule is that important admin actions are recorded.
 *
 * Demo storage: localStorage in this browser. TODO(backend): replace with
 * an append-only backend table written by the same request that performs
 * the action, so a log entry can't be skipped or forged from the browser.
 */

import { createBrowserStore, useIsClient } from "./browser-store";
import type { AdminRole } from "./roles";

export type AuditAction =
  | "auth.sign_in"
  | "auth.sign_out"
  | "verification.approve"
  | "verification.reject"
  | "verification.request_info";

export const AUDIT_ACTION_LABEL: Record<AuditAction, string> = {
  "auth.sign_in": "Signed in",
  "auth.sign_out": "Signed out",
  "verification.approve": "Approved application",
  "verification.reject": "Rejected application",
  "verification.request_info": "Requested more information",
};

export interface AuditEntry {
  id: string;
  at: string; // ISO timestamp
  actorId: string;
  actorName: string;
  actorRoles: AdminRole[];
  action: AuditAction;
  /** What the action was taken on, e.g. "Operator application: Malabar Coaches". */
  target?: string;
  /** Free-text reason the admin gave, where the action requires one. */
  reason?: string;
}

const store = createBrowserStore<AuditEntry[]>({ key: "tripconsole:admin-audit-log", storage: "local", fallback: [] });

export function appendAuditEntry(entry: Omit<AuditEntry, "id" | "at">): AuditEntry {
  const full: AuditEntry = {
    ...entry,
    id: `audit-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    at: new Date().toISOString(),
  };
  store.set([full, ...store.get()]);
  return full;
}

/** Newest first. Updates whenever any tab of this app appends an entry. */
export function useAuditLog() {
  const entries = store.useValue();
  const loaded = useIsClient();
  return { entries, loaded };
}
