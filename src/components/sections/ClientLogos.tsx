import Image from "next/image";
import Link from "next/link";
import { clients } from "@/content/clients";

/** One quiet row of client logos, each linking to its case study. */
export function ClientLogos({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="Clients our team has worked with" className={`grid grid-cols-2 items-center justify-items-center gap-x-6 gap-y-8 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-10 lg:justify-between ${className}`}>
      {clients.map((c) => (
        <li key={c.slug} className="last:col-span-2">
          <Link href={`/case-studies/${c.slug}/`} aria-label={`${c.name} case study`} className="flex h-16 items-center rounded-xl">
            <Image src={c.logo} alt={`${c.name} logo`} width={c.logoW} height={c.logoH} sizes="180px" className="max-h-16 w-auto max-w-[120px] sm:max-w-[150px] object-contain mix-blend-multiply" />
            {c.mark && <span className="ml-2 font-heading text-base sm:ml-3 sm:text-lg font-extrabold">{c.mark}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
