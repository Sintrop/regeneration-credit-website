import type { Metadata } from "next";
import { OG_IMAGE, localizedAlternates, localizedUrl } from "@/lib/metadata";
import initTranslations from "@/app/i18n";
import TranslationsProvider from "@/components/TranslationsProvider";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { HeroPrivacyPolicy } from "./components/HeroPrivacyPolicy";

const i18nNamespaces = ["privacy-policy-desktop"];
const PATH = "/desktop-apps/privacy-policy";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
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
      url: localizedUrl(PATH, locale),
      locale,
      siteName: t("regenerationCredit"),
      images: OG_IMAGE,
    },
    alternates: localizedAlternates(PATH, locale),
  };
}

export default async function PrivacyPolicyDesktopApps({ params }: Props) {
  const { locale } = await params;
  const { t, resources } = await initTranslations(locale, i18nNamespaces);

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <div className="bg-hero-forest w-full flex flex-col">
        <Header t={t} />

        <HeroPrivacyPolicy t={t} title="privacy.title" />
      </div>

      <main>
        <div className="container mx-auto px-5 lg:px-20 py-14 lg:py-20 max-w-3xl">
          <p className="text-sm text-ink-soft mb-8">{t("privacy.updated")}</p>

          <p className="mb-4">{t("privacy.intro")}</p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">{t("privacy.summaryTitle")}</h2>
          <p className="mb-4">{t("privacy.summary")}</p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">{t("privacy.localTitle")}</h2>
          <p className="mb-2">{t("privacy.localIntro")}</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>{t("privacy.localSettings")}</li>
            <li>{t("privacy.localContracts")}</li>
          </ul>
          <p className="mb-4">{t("privacy.localNote")}</p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">{t("privacy.walletTitle")}</h2>
          <p className="mb-4">{t("privacy.wallet")}</p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">{t("privacy.publicTitle")}</h2>
          <p className="mb-2">{t("privacy.publicIntro")}</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>{t("privacy.publicAddress")}</li>
            <li>{t("privacy.publicProfile")}</li>
            <li>{t("privacy.publicArea")}</li>
          </ul>
          <p className="mb-4">{t("privacy.publicFiles")}</p>
          <p className="mb-4 font-semibold">{t("privacy.publicWarning")}</p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">{t("privacy.cameraTitle")}</h2>
          <p className="mb-4">{t("privacy.camera")}</p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">{t("privacy.servicesTitle")}</h2>
          <p className="mb-2">{t("privacy.servicesIntro")}</p>
          <ul className="list-disc pl-6 mb-4 space-y-2">
            <li>{t("privacy.servicesRpc")}</li>
            <li>{t("privacy.servicesIpfs")}</li>
            <li>{t("privacy.servicesMetamask")}</li>
            <li>{t("privacy.servicesGithub")}</li>
            <li>{t("privacy.servicesSatellite")}</li>
          </ul>

          <h2 className="text-2xl font-semibold mt-6 mb-2">{t("privacy.rightsTitle")}</h2>
          <p className="mb-4">{t("privacy.rights")}</p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">{t("privacy.childrenTitle")}</h2>
          <p className="mb-4">{t("privacy.children")}</p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">{t("privacy.changesTitle")}</h2>
          <p className="mb-4">{t("privacy.changes")}</p>

          <h2 className="text-2xl font-semibold mt-6 mb-2">{t("privacy.sourceTitle")}</h2>
          <p className="mb-2">{t("privacy.source")}</p>
          <a
            href="https://github.com/Sintrop"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            https://github.com/Sintrop
          </a>
        </div>
      </main>

      <Footer t={t} />
    </TranslationsProvider>
  );
}
