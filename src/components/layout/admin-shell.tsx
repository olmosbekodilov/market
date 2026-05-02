"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useLocale } from "@/components/i18n/locale-provider";
import type { SharedSiteContent } from "@/server/services/site-content-service";

type AdminShellProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  topBar?: ReactNode;
  sharedContent?: SharedSiteContent;
};

export function AdminShell({ title, subtitle, topBar, children, sharedContent }: AdminShellProps) {
  const pathname = usePathname();
  const { t } = useLocale();

  const navItems = [
    { href: "/admin", label: t.nav.requestQueue },
    { href: "/admin/users", label: t.nav.userRoles },
    { href: "/admin/pricing", label: t.nav.pricingRules },
    { href: "/admin/content", label: t.nav.contentStudio },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      <aside className="hidden w-64 flex-col bg-slate-900 text-slate-300 md:flex">
        <div className="flex h-16 items-center border-b border-slate-800 px-6">
          <Logo
            compact
            href="/admin"
            imageUrl={sharedContent?.logoImageUrl}
            name={sharedContent?.adminBrandName || t.brand.adminName}
            variant="dark"
          />
        </div>
        <nav className="flex-1 space-y-1 px-3 py-6">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || (item.href !== "/admin" && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-rose-600 text-white"
                    : "hover:bg-slate-800 hover:text-white"
                }`}
                href={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-slate-800 p-4">
          <Link
            className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition hover:bg-slate-800"
            href="/"
          >
            {t.nav.exitAdmin}
          </Link>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="border-b border-slate-200 bg-white px-6 py-6 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
              {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
            </div>
            <div className="flex items-center gap-3">
              {topBar}
              <LanguageSwitcher />
            </div>
          </div>
        </header>
        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
