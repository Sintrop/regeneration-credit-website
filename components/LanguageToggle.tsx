"use client";

import { useTranslation } from "react-i18next";
import i18nConfig from "@/i18nConfig";
import { useChangeLocale } from "@/components/useChangeLocale";

interface Props {
  className?: string;
}

/** Compact language switch, for the header and the mobile menu. */
export function LanguageToggle({ className = "" }: Props) {
  const { i18n } = useTranslation();
  const changeLocale = useChangeLocale();

  return (
    <div className={`flex items-center gap-1 text-sm font-medium ${className}`}>
      {i18nConfig.locales.map((locale: string) => (
        <button
          key={locale}
          type="button"
          lang={locale}
          aria-pressed={i18n.language === locale}
          onClick={() => i18n.language !== locale && changeLocale(locale)}
          className={`rounded px-1.5 py-1 uppercase transition-opacity ${
            i18n.language === locale
              ? "underline underline-offset-4"
              : "opacity-60 hover:opacity-100"
          }`}
        >
          {locale}
        </button>
      ))}
    </div>
  );
}
