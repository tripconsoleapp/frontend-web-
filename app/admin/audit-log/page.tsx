"use client";

import { useMemo, useState } from "react";
import { AdminShell } from "@/components/admin/admin-shell";
import { cn } from "@/lib/cn";
import { ROLE_LABEL } from "@/lib/admin/roles";
import { AUDIT_ACTION_LABEL, useAuditLog, type AuditAction } from "@/lib/admin/audit-log";

const FILTERS: { id: "all" | "verification" | "auth"; label: string; match: (a: AuditAction) => boolean }[] = [
  { id: "all", label: "All", match: () => true },
  { id: "verification", label: "Verification", match: (a) => a.startsWith("verification.") },
  { id: "auth", label: "Sign-ins", match: (a) => a.startsWith("auth.") },
];

export default function AdminAuditLogPage() {
  const { entries, loaded } = useAuditLog();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const visible = useMemo(() => entries.filter((e) => FILTERS.find((f) => f.id === filter)!.match(e.action)), [entries, filter]);

  return (
    <AdminShell title="Audit Log" permission="audit.view">
      {() => (
        <div className="flex flex-col gap-5 pb-10">
          <p className="font-body text-sm text-text-grey">
            Every admin sign-in and every decision is recorded here and can&apos;t be edited or deleted. In demo mode the log is kept in this browser only.
          </p>
          <div className="flex gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={cn("rounded-full px-3 py-1.5 font-body text-sm font-medium", filter === f.id ? "bg-navy text-white" : "bg-navy/5 text-navy hover:bg-navy/10")}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-navy/10">
            <table className="w-full min-w-[720px] text-left font-body text-sm">
              <thead className="bg-navy/[0.03] text-xs uppercase tracking-wide text-text-grey">
                <tr>
                  <th className="px-4 py-3 font-semibold">When</th>
                  <th className="px-4 py-3 font-semibold">Admin</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
                  <th className="px-4 py-3 font-semibold">Target</th>
                  <th className="px-4 py-3 font-semibold">Reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/5">
                {loaded && visible.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-text-grey">No entries yet.</td>
                  </tr>
                )}
                {visible.map((e) => (
                  <tr key={e.id} className="align-top">
                    <td className="whitespace-nowrap px-4 py-3 text-text-grey">{new Date(e.at).toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-navy">{e.actorName}</p>
                      <p className="text-xs text-text-grey">{e.actorRoles.map((r) => ROLE_LABEL[r]).join(", ")}</p>
                    </td>
                    <td className="px-4 py-3 text-navy">{AUDIT_ACTION_LABEL[e.action]}</td>
                    <td className="px-4 py-3 text-navy">{e.target ?? "—"}</td>
                    <td className="px-4 py-3 text-navy">{e.reason ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminShell>
  );
}
