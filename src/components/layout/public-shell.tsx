"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useLocale } from "@/components/i18n/locale-provider";
import { Container } from "@/components/layout/container";

type PublicShellProps = {
  children: ReactNode;
  content?: {
    brandName?: string;
    brandTagline?: string;
    footerDescription?: string;
    footerServiceTitle?: string;
    footerAccountTitle?: string;
    footerLegalTitle?: string;
    logoImageUrl?: string;
    footerTermsUrl?: string;
    footerPrivacyUrl?: string;
    footerShippingGuideUrl?: string;
  };
};

export function PublicShell({ children, content }: PublicShellProps) {
  const { t } = useLocale();

  const navItems = [
    { href: "/#service", label: t.nav.service },
    { href: "/#how-it-works", label: t.nav.howItWorks },
    { href: "/#trust", label: t.nav.trust },
    { href: "/support", label: t.nav.support },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-line/80 bg-background/95 backdrop-blur-sm">
        <Container className="flex h-20 items-center justify-between gap-8">
          <div className="flex items-center gap-10">
            <Logo
              imageUrl={content?.logoImageUrl}
              name={content?.brandName || t.brand.name}
              tagline={content?.brandTagline || t.brand.tagline}
            />
            <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
              {navItems.map((item) => (
                <Link key={item.href} className="transition hover:text-accent" href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex">
              <LanguageSwitcher />
            </div>
            <Link className="hidden text-sm font-medium text-muted transition hover:text-accent md:inline-flex" href="/sign-in">
              {t.nav.signIn}
            </Link>
            <Link
              className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-2.5 text-sm font-medium !text-white shadow-sm hover:bg-accent-strong hover:shadow-md"
              href="/request"
            >
              {t.nav.newRequest}
            </Link>
          </div>
        </Container>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-stone-200 bg-stone-900 py-12 text-sm text-stone-300">
        <Container className="grid gap-8 md:grid-cols-4">
          <div>
            <Logo
              compact
              imageUrl={content?.logoImageUrl}
              name={content?.brandName || t.brand.name}
              tagline={content?.brandTagline || t.brand.tagline}
              variant="dark"
            />
            <p className="mt-4 text-stone-400">
              {content?.footerDescription || content?.brandTagline || t.brand.tagline}
            </p>
          </div>
          <div>
            <h4 className="mb-4 font-medium text-white">{content?.footerServiceTitle || t.nav.service}</h4>
            <ul className="space-y-2">
              <li><Link className="hover:text-white" href="/request">{t.nav.newRequest}</Link></li>
              <li><Link className="hover:text-white" href="/#how-it-works">{t.nav.howItWorks}</Link></li>
              <li><Link className="hover:text-white" href="/support">{t.nav.support}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-medium text-white">{content?.footerAccountTitle || t.nav.account}</h4>
            <ul className="space-y-2">
              <li><Link className="hover:text-white" href="/sign-in">{t.nav.signIn}</Link></li>
              <li><Link className="hover:text-white" href="/sign-up">{t.nav.createAccount}</Link></li>
              <li><Link className="hover:text-white" href="/dashboard">{t.nav.dashboard}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-medium text-white">{content?.footerLegalTitle || t.nav.legal}</h4>
            <ul className="space-y-2">
              <li><a className="hover:text-white" href={content?.footerTermsUrl || "#"}>{t.nav.terms}</a></li>
              <li><a className="hover:text-white" href={content?.footerPrivacyUrl || "#"}>{t.nav.privacy}</a></li>
              <li><a className="hover:text-white" href={content?.footerShippingGuideUrl || "#"}>{t.nav.shippingGuide}</a></li>
            </ul>
          </div>
        </Container>
      </footer>
    </div>
  );
}
