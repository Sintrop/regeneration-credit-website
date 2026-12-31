import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import WindowsIcon from "@/public/assets/icons/win.png";
import LinuxIcon from "@/public/assets/icons/linux.png";
import MacosIcon from "@/public/assets/icons/macos.png";
import AndroidIcon from "@/public/assets/icons/android.png";
import { AssetReleaseProps, ReleaseProps } from "@/types/github";
import { TType } from "@/types/t";

interface Installer {
  label: string;
  image: StaticImageData;
  asset: AssetReleaseProps;
}

/** One entry per system; the first extension found in the release is offered. */
const SYSTEMS: { label: string; image: StaticImageData; extensions: string[] }[] = [
  { label: "Windows", image: WindowsIcon, extensions: [".exe"] },
  { label: "Linux", image: LinuxIcon, extensions: [".deb", ".AppImage", ".snap"] },
  { label: "Android (APK)", image: AndroidIcon, extensions: [".apk"] },
];

function macLabel(name: string): string {
  if (/arm64|aarch64/i.test(name)) return "macOS (Apple Silicon)";
  if (/x64|x86_64|intel/i.test(name)) return "macOS (Intel)";
  return "macOS";
}

function installersFrom(assets: AssetReleaseProps[]): Installer[] {
  const files = assets.filter((asset) => !/testnet/i.test(asset.name));

  const installers = SYSTEMS.flatMap(({ label, image, extensions }) => {
    const asset = extensions
      .map((extension) => files.find((file) => file.name.endsWith(extension)))
      .find(Boolean);
    return asset ? [{ label, image, asset }] : [];
  });

  const mac = files
    .filter((file) => file.name.endsWith(".dmg"))
    .map((asset) => ({ label: macLabel(asset.name), image: MacosIcon, asset }));

  return [...installers, ...mac];
}

interface Props {
  t: TType;
  name: string;
  description: string;
  repository: string;
  release?: ReleaseProps;
  children?: React.ReactNode;
}

export function DownloadCard({
  t,
  name,
  description,
  repository,
  release,
  children,
}: Props) {
  const installers = release ? installersFrom(release.assets) : [];

  return (
    <article className="rounded-2xl border border-line bg-surface p-6 lg:p-8">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl">{name}</h2>
        {release && (
          <span className="rounded-full bg-brand-tint px-3 py-1 text-xs font-medium text-brand-deep">
            {release.name || release.tag_name}
          </span>
        )}
      </div>
      <p className="mt-2 max-w-2xl text-ink-soft">{description}</p>

      {children && <div className="mt-6">{children}</div>}

      {installers.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {installers.map(({ label, image, asset }) => (
            <Link
              key={asset.id}
              href={asset.browser_download_url}
              className="inline-flex h-14 items-center gap-3 rounded-xl bg-brand-forest px-5 font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              <Image src={image} alt="" width={24} height={24} />
              {label}
              <FiDownload size={16} />
            </Link>
          ))}
        </div>
      )}

      <Link
        href={`https://github.com/${repository}/releases`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-deep hover:underline"
      >
        {t("allVersions")}
        <FiArrowUpRight size={15} />
      </Link>
    </article>
  );
}
