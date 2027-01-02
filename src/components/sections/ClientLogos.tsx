import Image from "next/image";
import Link from "next/link";
import { clients } from "@/content/clients";
import { cn } from "@/lib/cn";

/** Logos have very different shapes, so each is scaled to cover about the same area and looks equally important. */
const LOGO_AREA = 5600;

/** Client logos, each linking to its case study. Phones: matching white tiles. Larger screens: one row. */
export function ClientLogos({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="Clients our team has worked with" className={cn("grid grid-cols-2 gap-3 lg:grid-cols-5 lg:gap-4", className)}>
      {clients.map((c) => {
        const ratio = c.logoW / c.logoH;
        const width = Math.round(Math.min(128, Math.sqrt((c.mark ? LOGO_AREA / 3 : LOGO_AREA) * ratio)));
        return (
          <li key={c.slug} className="last:odd:col-span-2 lg:last:odd:col-span-1">
            <Link href={`/case-studies/${c.slug}/`} aria-label={`${c.name} case study`} className="flex h-24 items-center justify-center gap-2 rounded-2xl bg-white px-3 transition hover:ring-2 hover:ring-aqua sm:h-28">
              <Image src={c.logo} alt={`${c.name} logo`} width={c.logoW} height={c.logoH} sizes="180px" style={{ width }} className="h-auto max-w-full" />
              {c.mark && <span className="font-heading text-lg font-extrabold">{c.mark}</span>}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
