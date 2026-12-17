"use client";

/**
 * Admin Panel — admin session.
 *
 * There is no admin authentication in the backend yet, so the admin panel
 * only runs in demo mode (NEXT_PUBLIC_DEMO_MODE=true). Demo sign-in picks
 * one of the fixed demo admin accounts below, one per role plus one that
 * holds two roles, so every permission combination can be tried.
 *
 * TODO(backend): replace with real admin login (email + password + a
 * second factor) against an admin-only auth endpoint, issuing a session
 * that carries the admin's roles. Nothing here should survive that swap
 * except the AdminSession shape.
 */

import { useCallback } from "react";
import { createBrowserStore, useIsClient } from "./browser-store";
import { DEMO_MODE } from "@/lib/demo-backend";
import { appendAuditEntry } from "./audit-log";
import type { AdminRole } from "./roles";

export const ADMIN_PANEL_AVAILABLE = DEMO_MODE;

export interface AdminAccount {
  id: string;
  name: string;
  email: string;
  roles: AdminRole[];
}

export type AdminSession = AdminAccount;

export const DEMO_ADMIN_ACCOUNTS: AdminAccount[] = [
  { id: "demo-admin-super", name: "Super Admin (Demo)", email: "super@admin.tripconsole.local", roles: ["SUPER_ADMIN"] },
  { id: "demo-admin-ops", name: "Operations Admin (Demo)", email: "ops@admin.tripconsole.local", roles: ["OPERATIONS_ADMIN"] },
  { id: "demo-admin-content", name: "Content Admin (Demo)", email: "content@admin.tripconsole.local", roles: ["CONTENT_ADMIN"] },
  { id: "demo-admin-provider", name: "Provider Manager (Demo)", email: "providers@admin.tripconsole.local", roles: ["PROVIDER_MANAGER"] },
  { id: "demo-admin-finance", name: "Finance Admin (Demo)", email: "finance@admin.tripconsole.local", roles: ["FINANCE_ADMIN"] },
  { id: "demo-admin-support", name: "Support Admin (Demo)", email: "support@admin.tripconsole.local", roles: ["SUPPORT_ADMIN"] },
  {
    id: "demo-admin-ops-support",
    name: "Ops + Support Admin (Demo)",
    email: "ops-support@admin.tripconsole.local",
    roles: ["OPERATIONS_ADMIN", "SUPPORT_ADMIN"],
  },
];

const store = createBrowserStore<{ id: string } | null>({ key: "tripconsole:admin-session", storage: "session", fallback: null });

/** Re-resolves the stored id against the account list, so a stale stored
 *  copy can never carry roles the account doesn't have. */
function resolve(stored: { id: string } | null): AdminSession | null {
  if (!ADMIN_PANEL_AVAILABLE || !stored) return null;
  return DEMO_ADMIN_ACCOUNTS.find((a) => a.id === stored.id) ?? null;
}

export function signInDemoAdmin(accountId: string): AdminSession | null {
  if (!ADMIN_PANEL_AVAILABLE) return null;
  const account = DEMO_ADMIN_ACCOUNTS.find((a) => a.id === accountId);
  if (!account) return null;
  store.set({ id: account.id });
  appendAuditEntry({ actorId: account.id, actorName: account.name, actorRoles: account.roles, action: "auth.sign_in" });
  return account;
}

export function signOutAdmin(session: AdminSession) {
  appendAuditEntry({ actorId: session.id, actorName: session.name, actorRoles: session.roles, action: "auth.sign_out" });
  store.set(null);
}

export function useAdminSession() {
  const session = resolve(store.useValue());
  const loaded = useIsClient();
  const signOut = useCallback(() => {
    if (session) signOutAdmin(session);
  }, [session]);
  return { session, loaded, signOut };
}
