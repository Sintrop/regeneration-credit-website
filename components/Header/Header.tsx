import Link from "next/link";
import Image from "next/image";
import ImageRc from "@/public/assets/img/rc.png";
import { TType } from "@/types/t";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import { LanguageToggle } from "@/components/LanguageToggle";
import { NavMenuMobile } from "./components/NavMenuMobile";
import { HiOutlineBars3BottomRight } from "react-icons/hi2";

interface Props {
  t: TType;
}
export async function Header({ t }: Props) {
  const links = [
    { href: "/community", label: t("communityNav") },
    { href: "/supporters", label: t("supporters") },
    { href: "/tokenomics", label: t("tokenomics") },
    { href: "/resources", label: t("resources") },
    { href: "/network", label: t("network") },
    { href: "/faq", label: t("faq") },
  ];

  return (
    <header className="container mx-auto px-5 lg:px-20 py-6 flex items-center justify-between">
      <Link className="flex items-center gap-3" href="/">
        <Image
          src={ImageRc}
          alt="Regeneration Credit"
          quality={100}
          className="w-9 h-9 md:w-10 md:h-10 object-contain"
        />

        <span className="font-anta text-white uppercase tracking-wide text-sm md:text-base">
          {t("regenerationCredit")}
        </span>
      </Link>

      <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-white/80 text-sm font-medium whitespace-nowrap transition-colors hover:text-white"
          >
            {link.label}
          </Link>
        ))}

        <LanguageToggle className="text-white" />

        <Link
          href="/download"
          className="rounded-full bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-brand-forest transition-colors hover:bg-brand-tint"
        >
          {t("downloadAppNav")}
        </Link>
      </nav>

      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger aria-label="Open menu">
            <HiOutlineBars3BottomRight size={26} color="white" />
          </SheetTrigger>
          <NavMenuMobile t={t} />
        </Sheet>
      </div>
    </header>
  );
}
