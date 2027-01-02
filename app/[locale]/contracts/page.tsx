import type { Metadata } from "next";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import TranslationsProvider from "@/components/TranslationsProvider";
import initTranslations from "@/app/i18n";
import { OG_IMAGE, localizedAlternates, localizedUrl } from "@/lib/metadata";
import {
  CONTRACTS,
  ContractName,
  RC_MARKET_ADDRESS,
  RC_TOKEN_V1_ADDRESS,
  explorerAddressUrl,
} from "@/lib/contracts";
import { REPOSITORY_URL } from "@/lib/documents";
import { PageHero } from "@/components/PageHero/PageHero";
import { Footer } from "@/components/Footer/Footer";

const i18nNamespaces = ["contracts"];
const PATH = "/contracts";

const GROUPS: { key: string; contracts: ContractName[] }[] = [
  { key: "token", contracts: ["RegenerationCredit", "RegenerationCreditImpact"] },
  {
    key: "community",
    contracts: [
      "CommunityRules",
      "InvitationRules",
      "RegeneratorRules",
      "InspectorRules",
      "ResearcherRules",
      "DeveloperRules",
      "ContributorRules",
      "ActivistRules",
      "SupporterRules",
    ],
  },
  {
    key: "verification",
    contracts: [
      "InspectionRules",
      "RegenerationIndexRules",
      "ValidationRules",
      "VoteRules",
    ],
  },
  {
    key: "pools",
    contracts: [
      "RegeneratorPool",
      "InspectorPool",
      "ResearcherPool",
      "DeveloperPool",
      "ContributorPool",
      "ActivistPool",
      "ValidationPool",
    ],
  },
];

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

function ContractRow({
  name,
  description,
  address,
}: {
  name: string;
  description: string;
  address: string;
}) {
  return (
    <li className="flex flex-col gap-2 p-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
      <div>
        <h3 className="text-lg">{name}</h3>
        <p className="text-sm text-ink-soft">{description}</p>
      </div>
      <Link
        href={explorerAddressUrl(address)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 break-all font-mono text-xs text-brand-deep hover:underline lg:shrink-0"
      >
        {address}
        <FiArrowUpRight size={14} className="shrink-0" />
      </Link>
    </li>
  );
}

export default async function Contracts({ params }: Props) {
  const { locale } = await params;
  const { t, resources } = await initTranslations(locale, i18nNamespaces);

  return (
    <TranslationsProvider
      namespaces={i18nNamespaces}
      locale={locale}
      resources={resources}
    >
      <PageHero t={t} title={t("title")} lead={t("lead")} />

      <main className="container mx-auto px-5 lg:px-20 py-14 lg:py-20 flex flex-col gap-14">
        {GROUPS.map((group) => (
          <section key={group.key}>
            <h2 className="text-2xl md:text-3xl">{t(`groups.${group.key}`)}</h2>
            <ul className="mt-5 divide-y divide-line rounded-2xl border border-line bg-surface">
              {group.contracts.map((name) => (
                <ContractRow
                  key={name}
                  name={name}
                  description={t(`descriptions.${name}`)}
                  address={CONTRACTS[name]}
                />
              ))}
            </ul>
          </section>
        ))}

        <section>
          <h2 className="text-2xl md:text-3xl">{t("marketTitle")}</h2>
          <p className="mt-3 text-ink-soft max-w-2xl">{t("marketLead")}</p>
          <ul className="mt-5 rounded-2xl border border-line bg-surface">
            <ContractRow
              name="RCMarket"
              description={t("descriptions.RCMarket")}
              address={RC_MARKET_ADDRESS}
            />
          </ul>
        </section>

        <section id="v1">
          <h2 className="text-2xl md:text-3xl">{t("v1Title")}</h2>
          <p className="mt-3 text-ink-soft max-w-2xl">{t("v1Lead")}</p>
          <ul className="mt-5 rounded-2xl border border-line bg-surface">
            <ContractRow
              name={t("v1TokenName")}
              description={t("v1TokenDescription")}
              address={RC_TOKEN_V1_ADDRESS}
            />
          </ul>
        </section>

        <Link
          href={REPOSITORY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand-deep hover:underline"
        >
          {t("viewCode")}
          <FiArrowUpRight size={15} />
        </Link>
      </main>

      <Footer t={t} />
    </TranslationsProvider>
  );
}
