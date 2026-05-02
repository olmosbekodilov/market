"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useLocale } from "@/components/i18n/locale-provider";
import { Container } from "@/components/layout/container";
import type { SharedSiteContent } from "@/server/services/site-content-service";

type CustomerShellProps = {
  children: ReactNode;
  sharedContent?: SharedSiteContent;
};

export function CustomerShell({ children, sharedContent }: CustomerShellProps) {
  const pathname = usePathname();
  const { t } = useLocale();

  const navItems = [
    { href: "/dashboard", label: t.nav.dashboard },
    { href: "/request", label: t.nav.newRequest },
    { href: "/profile", label: t.nav.profile },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f8] text-stone-900">
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-white">
        <Container className="flex h-16 items-center justify-between gap-8">
          <div className="flex items-center gap-8">
            <Logo
              compact
              imageUrl={sharedContent?.logoImageUrl}
              name={sharedContent?.brandName || t.brand.name}
              tagline={sharedContent?.brandTagline || t.brand.tagline}
            />
            <nav className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`));

                return (
                  <Link
                    key={item.href}
                    className={`rounded-md px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-rose-50 text-rose-800"
                        : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
                    }`}
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <SignOutButton />
          </div>
        </Container>
      </header>

      <main className="py-8">
        <Container>{children}</Container>
      </main>
    </div>
  );
}
