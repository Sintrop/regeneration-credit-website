import type { Metadata } from "next";
import Link from "next/link";
import TranslationsProvider from "@/components/TranslationsProvider";
import initTranslations from "@/app/i18n";
import { OG_IMAGE, localizedAlternates, localizedUrl } from "@/lib/metadata";
import { PageHero } from "@/components/PageHero/PageHero";
import { Footer } from "@/components/Footer/Footer";
import { AppStoreLinks } from "@/components/AppStoreLinks/AppStoreLinks";
import { getReleasesFromGitHub } from "@/services/github";
import { DownloadCard } from "./_components/DownloadCard";

const i18nNamespaces = ["download"];

const RC_CORE = "Sintrop/regeneration-credit-core";
const RC_MOBILE = "Sintrop/regeneration-credit-mobile";
const SINTROPIA = "Sintrop/Sintropia-method";

async function latestRelease(repository: string) {
  const [username, repo] = repository.split("/");
  const releases = await getReleasesFromGitHub({ username, repo });
  return releases.find((release) => !release.draft && !release.prerelease);
}

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale;
  const { t } = await initTranslations(locale, i18nNamespaces);

  return {
    title: t("seo-title"),
    description: t("seo-description"),
    openGraph: {
      type: "website",
      title: t("seo-title") as string,
      description: t("seo-description") as string,
      alternateLocale: ["en", "pt"],
      url: localizedUrl("/download", locale),
      locale,
      siteName: t("regenerationCredit"),
      images: OG_IMAGE,
    },
    alternates: localizedAlternates("/download", locale),
  };
}

export default async function Download({ params }: Props) {
  const { locale } = await params;
  const { t, resources } = await initTranslations(locale, i18nNamespaces);

  const [rcCore, rcMobile, sintropia] = await Promise.all(
    [RC_CORE, RC_MOBILE, SINTROPIA].map(latestRelease)
  );

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <PageHero t={t} title={t("downloadTitle")} lead={t("downloadLead")} />

      <main className="container mx-auto px-5 lg:px-20 py-14 lg:py-20 flex flex-col gap-6">
        <DownloadCard
          t={t}
          name={t("mobileName")}
          description={t("mobileDescription")}
          repository={RC_MOBILE}
          release={rcMobile}
        >
          <AppStoreLinks />
        </DownloadCard>

        <DownloadCard
          t={t}
          name="Regeneration Credit Core"
          description={t("coreDescription")}
          repository={RC_CORE}
          release={rcCore}
        />

        <DownloadCard
          t={t}
          name={t("sintropiaName")}
          description={t("sintropiaDescription")}
          repository={SINTROPIA}
          release={sintropia}
        />

        <p className="mt-6 text-ink-soft">
          {t("firstTime")}{" "}
          <Link
            href="/network"
            className="font-semibold text-brand-deep hover:underline"
          >
            {t("firstTimeLink")}
          </Link>
        </p>
      </main>

      <Footer t={t} />
    </TranslationsProvider>
  );
}
