import type { Metadata } from "next";
import TranslationsProvider from "@/components/TranslationsProvider";
import initTranslations from "@/app/i18n";
import { OG_IMAGE, localizedAlternates, localizedUrl } from "@/lib/metadata";
import { ISSUES_URL } from "@/lib/documents";
import { PageHero } from "@/components/PageHero/PageHero";
import { Footer } from "@/components/Footer/Footer";

const i18nNamespaces = ["privacy-policy"];
const PATH = "/privacy-policy";

type Section = { title: string; paragraphs?: string[]; items?: string[]; note?: string };

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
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

export default async function PrivacyPolicy({ params }: Props) {
  const { locale } = await params;
  const { t, resources } = await initTranslations(locale, i18nNamespaces);

  const summary = t("summary", { returnObjects: true }) as string[];
  const sections = t("sections", { returnObjects: true }) as Section[];

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <PageHero t={t} title={t("title")} lead={t("lead")} />

      <main className="container mx-auto px-5 lg:px-20 py-14 lg:py-20">
        <div className="max-w-3xl">
          <p className="text-sm text-ink-soft">{t("updated")}</p>

          <section className="mt-6 rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-xl">{t("summaryTitle")}</h2>
            <ul className="mt-4 list-disc pl-5 space-y-2">
              {summary.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="text-2xl">{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-ink-soft">
                  {paragraph}
                </p>
              ))}
              {section.items && (
                <ul className="mt-3 list-disc pl-5 space-y-2 text-ink-soft">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.note && (
                <p className="mt-3 font-semibold">{section.note}</p>
              )}
            </section>
          ))}

          <section className="mt-10">
            <h2 className="text-2xl">{t("contactTitle")}</h2>
            <p className="mt-3 text-ink-soft">{t("contact")}</p>
            <a
              href={ISSUES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block break-all font-semibold text-brand-deep hover:underline"
            >
              {ISSUES_URL}
            </a>
          </section>
        </div>
      </main>

      <Footer t={t} />
    </TranslationsProvider>
  );
}
