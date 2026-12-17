"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { ADMIN_PANEL_AVAILABLE, DEMO_ADMIN_ACCOUNTS, signInDemoAdmin, useAdminSession } from "@/lib/admin/session";
import { ROLE_DESCRIPTION, ROLE_LABEL } from "@/lib/admin/roles";

export default function AdminLoginPage() {
  const router = useRouter();
  const { session, loaded } = useAdminSession();
  const [selected, setSelected] = useState(DEMO_ADMIN_ACCOUNTS[0].id);

  useEffect(() => {
    if (loaded && session) router.replace("/admin/dashboard");
  }, [loaded, session, router]);

  if (!ADMIN_PANEL_AVAILABLE) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white px-6 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-navy/5 text-navy">
          <Lock size={24} />
        </span>
        <h1 className="font-heading text-2xl font-semibold text-navy">Admin sign-in isn&apos;t connected yet</h1>
        <p className="max-w-md font-body text-base text-text-grey">
          The admin panel currently runs only in demo mode (NEXT_PUBLIC_DEMO_MODE=true). Real admin login needs admin authentication in the backend.
        </p>
      </div>
    );
  }

  const handleSignIn = () => {
    if (signInDemoAdmin(selected)) router.replace("/admin/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy/[0.03] px-4 py-12">
      <div className="w-full max-w-xl rounded-2xl border border-navy/10 bg-white p-8" style={{ boxShadow: "var(--tc-shadow-card)" }}>
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white">
            <ShieldCheck size={20} />
          </span>
          <div>
            <h1 className="font-heading text-2xl font-bold text-navy">TripConsole Admin</h1>
            <p className="font-body text-sm text-text-grey">Sign in to the admin panel</p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-orange/30 bg-orange/5 p-4">
          <p className="font-body text-xs font-semibold uppercase tracking-wide text-orange">Demo mode</p>
          <p className="mt-1 font-body text-sm text-navy">
            Pick a demo admin account to see what each role can access. Real admin login with a password and a second factor needs the backend.
          </p>
        </div>

        <fieldset className="mt-6 flex flex-col gap-2">
          <legend className="mb-2 font-body text-xs font-semibold uppercase tracking-wide text-text-grey">Demo admin account</legend>
          {DEMO_ADMIN_ACCOUNTS.map((account) => (
            <label
              key={account.id}
              className={cn(
                "flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors",
                selected === account.id ? "border-orange bg-orange/5" : "border-navy/10 hover:bg-navy/[0.02]"
              )}
            >
              <input
                type="radio"
                name="admin-account"
                value={account.id}
                checked={selected === account.id}
                onChange={() => setSelected(account.id)}
                className="mt-1 accent-orange"
              />
              <span>
                <span className="block font-body text-sm font-semibold text-navy">{account.roles.map((r) => ROLE_LABEL[r]).join(" + ")}</span>
                <span className="block font-body text-xs text-text-grey">{account.roles.map((r) => ROLE_DESCRIPTION[r]).join(" ")}</span>
              </span>
            </label>
          ))}
        </fieldset>

        <Button variant="accent" className="mt-6 w-full" onClick={handleSignIn}>
          Sign in
        </Button>
      </div>
    </div>
  );
}
