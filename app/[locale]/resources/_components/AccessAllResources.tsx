import { TType } from "@/types/t";
import {
  AUDIT_URL,
  REPOSITORY_URL,
  v2ReportUrl,
  whitepaperUrl,
  whitepaperV1Url,
} from "@/lib/documents";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

interface Props {
  t: TType;
  locale: string;
}
export function AccessAllResources({ t, locale }: Props) {
  const documents = [
    {
      title: t("whitepaper"),
      description: t("descPaper"),
      href: whitepaperUrl(locale),
      external: true,
    },
    {
      title: t("v2Report"),
      description: t("descV2Report"),
      href: v2ReportUrl(locale),
      external: true,
    },
    {
      title: t("audit"),
      description: t("descAudit"),
      href: AUDIT_URL,
      external: true,
    },
    {
      title: t("publications"),
      description: t("descPublications"),
      href: "/publications",
      external: false,
    },
  ];

  const tools = [
    {
      title: t("contracts"),
      description: t("descContracts"),
      href: "/contracts",
      external: false,
    },
    {
      title: t("usersPortal"),
      description: t("descUsers"),
      href: "https://users.regenerationcredit.org",
      external: true,
    },
    {
      title: t("explorer"),
      description: t("descExplorer"),
      href: "https://explorer.sintrop.com",
      external: true,
    },
    {
      title: t("sourceCode"),
      description: t("descGithub"),
      href: REPOSITORY_URL,
      external: true,
    },
    {
      title: t("documentation"),
      description: t("descDocs"),
      href: "https://docs.regenerationcredit.org",
      external: true,
    },
    {
      title: t("downloadApps"),
      description: t("descDownloadApps"),
      href: "/download",
      external: false,
    },
  ];

  const archive = [
    {
      title: t("whitepaperV1"),
      description: t("descPaperV1"),
      href: whitepaperV1Url(locale),
      external: true,
    },
  ];

  return (
    <div className="flex flex-col gap-14">
      <ResourceGroup title={t("groupDocuments")} items={documents} />
      <ResourceGroup title={t("groupTools")} items={tools} />
      <ResourceGroup
        title={t("groupArchive")}
        description={t("groupArchiveLead")}
        items={archive}
      />
    </div>
  );
}

interface Resource {
  title: string;
  description: string;
  href: string;
  external: boolean;
}

function ResourceGroup({
  title,
  description,
  items,
}: {
  title: string;
  description?: string;
  items: Resource[];
}) {
  return (
    <section>
      <h2 className="text-2xl md:text-3xl">{title}</h2>
      {description && (
        <p className="mt-3 text-ink-soft max-w-2xl">{description}</p>
      )}
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            className="group flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-brand"
          >
            <h3 className="flex items-center justify-between gap-2 text-xl">
              {item.title}
              <FiArrowUpRight
                size={18}
                className="text-ink-soft transition-colors group-hover:text-brand"
              />
            </h3>
            <p className="text-ink-soft">{item.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
