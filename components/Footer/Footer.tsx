import ImageRc from "@/public/assets/img/rc.png";
import Image from "next/image";
import Link from "next/link";
import { REPOSITORY_URL } from "@/lib/documents";
import { TType } from "@/types/t";
import LanguageChanger from "../LanguageChanger";

interface Props {
  t: TType;
}
export async function Footer({ t }: Props) {
  const columns = [
    {
      title: t("footerParticipate"),
      links: [
        { href: "/download", label: t("downloadAppNav") },
        { href: "/community", label: t("communityNav") },
        { href: "/supporters", label: t("supporters") },
        { href: "/network", label: t("network") },
      ],
    },
    {
      title: t("footerLearn"),
      links: [
        { href: "/tokenomics", label: t("tokenomics") },
        { href: "/resources", label: t("resources") },
        { href: "/publications", label: t("publications") },
        { href: "/faq", label: t("faq") },
      ],
    },
    {
      title: t("footerVerify"),
      links: [
        { href: "/contracts", label: t("contracts") },
        { href: "/privacy-policy", label: t("privacyPolicy") },
        { href: REPOSITORY_URL, label: "GitHub", external: true },
        {
          href: "https://users.regenerationcredit.org",
          label: t("footerUsersPortal"),
          external: true,
        },
      ],
    },
  ];

  return (
    <footer className="bg-hero-forest text-white">
      <div className="container mx-auto px-5 lg:px-20 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div className="flex flex-col items-start gap-5">
            <Link className="flex items-center gap-3" href="/">
              <Image
                src={ImageRc}
                alt="Regeneration Credit"
                quality={100}
                className="w-10 h-10 object-contain"
              />
              <span className="font-anta uppercase tracking-wide text-sm">
                {t("regenerationCredit")}
              </span>
            </Link>
            <p className="max-w-sm text-sm text-white/70">{t("projectNote")}</p>
            <LanguageChanger />
          </div>

          <nav className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <span className="text-xs font-semibold uppercase tracking-wide text-white/60">
                  {column.title}
                </span>
                {column.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    target={"external" in link ? "_blank" : undefined}
                    rel={"external" in link ? "noopener noreferrer" : undefined}
                    className="text-white/80 text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>

        <p className="mt-12 pt-6 border-t border-white/15 text-xs text-white/60">
          © {new Date().getFullYear()} {t("regenerationCredit")}
        </p>
      </div>
    </footer>
  );
}
