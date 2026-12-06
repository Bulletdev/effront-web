"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { LangSwitch } from "./LangSwitch";
import { MenuIcon } from "./MenuIcon";
import type { Locale } from "@/i18n/routing";

export function SiteNav({ locale, pathname }: { locale: Locale; pathname: string }) {
  const t = useTranslations("Nav");
  const [open, setOpen] = useState(false);

  const linkClass =
    "font-mono text-[13.5px] font-medium text-(--muted-fg) transition-colors hover:text-(--fg)";

  return (
    <nav className="site-nav">
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link href="/" className="wordmark" onClick={() => setOpen(false)}>
          Effront<span className="dot">.</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/services" className={linkClass}>
            {t("services")}
          </Link>
          <Link href="/careers" className={linkClass}>
            {t("careers")}
          </Link>
          <Link href="/about" className={linkClass}>
            {t("about")}
          </Link>
          <LangSwitch locale={locale} pathname={pathname} />
          <Link href="/#contato" className="btn-tactical sm">
            {t("talk")}
          </Link>
          <span className="mx-1 h-5 w-px bg-(--muted-fg)/25" aria-hidden="true" />
          <a
            href="https://academy.effront.gg"
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkClass} inline-flex items-center gap-1.5`}
          >
            <Image
              src="/icons/graduation-cap-white.svg"
              alt=""
              aria-hidden="true"
              width={20}
              height={20}
            />
            <span className="text-base font-semibold" style={{ fontFamily: "var(--font-display)" }}>
              {t("academy")}
            </span>
          </a>
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <a
            href="https://academy.effront.gg"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-11 items-center justify-center text-(--fg) transition-opacity hover:opacity-70"
            aria-label="Academy"
          >
            <Image
              src="/icons/graduation-cap-white.svg"
              alt=""
              aria-hidden="true"
              width={20}
              height={20}
            />
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center text-(--fg)"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-nav-panel md:hidden">
          <div className="wrap flex flex-col gap-1 py-4">
            <Link href="/services" className="mobile-nav-link" onClick={() => setOpen(false)}>
              {t("services")}
            </Link>
            <Link href="/careers" className="mobile-nav-link" onClick={() => setOpen(false)}>
              {t("careers")}
            </Link>
            <Link href="/about" className="mobile-nav-link" onClick={() => setOpen(false)}>
              {t("about")}
            </Link>
            <div className="mt-3 flex items-center justify-between gap-4">
              <LangSwitch locale={locale} pathname={pathname} />
              <Link href="/#contato" className="btn-tactical sm" onClick={() => setOpen(false)}>
                {t("talk")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
