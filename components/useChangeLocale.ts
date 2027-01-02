"use client";

import { usePathname, useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import i18nConfig from "@/i18nConfig";

const COOKIE_DAYS = 30;

/** Opens the current page in another language and remembers the choice. */
export function useChangeLocale() {
  const { i18n } = useTranslation();
  const router = useRouter();
  const pathname = usePathname();

  return (locale: string) => {
    const expires = new Date(Date.now() + COOKIE_DAYS * 24 * 60 * 60 * 1000);
    document.cookie = `NEXT_LOCALE=${locale};expires=${expires.toUTCString()};path=/`;

    const path =
      i18n.language === i18nConfig.defaultLocale
        ? pathname
        : pathname.replace(new RegExp(`^/${i18n.language}(?=/|$)`), "");

    router.push(`/${locale}${path}`);
    router.refresh();
  };
}
