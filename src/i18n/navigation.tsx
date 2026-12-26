"use client";

import { useLocale } from "next-intl";
import { usePathname as useNextPathname } from "next/navigation";
import type { AnchorHTMLAttributes } from "react";
import { routing } from "./routing";

/** Adds the locale prefix: none for Arabic, `/en` for English. */
export function localePath(href: string, locale: string) {
  if (locale === routing.defaultLocale) return href;
  return href.startsWith("/#") ? `/${locale}${href.slice(1)}` : `/${locale}${href === "/" ? "" : href}`;
}

/**
 * A plain anchor. The export is moved after the build (Arabic goes from /ar to
 * the root), so Next's client-side navigation would look for the old paths.
 */
export function Link({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const locale = useLocale();
  return <a href={localePath(href, locale)} {...props} />;
}

/** The current path without its locale prefix or trailing slash. */
export function usePathname() {
  const path = useNextPathname().replace(/^\/(ar|en)(?=\/|$)/, "").replace(/\/$/, "");
  return path || "/";
}
