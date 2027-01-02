import Image from "next/image";
import Link from "next/link";
import { clients } from "@/content/clients";

export function ClientLogos({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="Clients our team has worked with" className={`grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 ${className}`}>
      {clients.map((c) => (
        <li key={c.slug} className="last:col-span-2 sm:last:col-span-1">
          <Link href={`/case-studies/${c.slug}/`} aria-label={`${c.name} case study`} className="flex h-28 items-center justify-center rounded-3xl bg-white p-6 ring-1 ring-teal/10 transition hover:shadow-card">
            <Image src={c.logo} alt={`${c.name} logo`} width={c.logoW} height={c.logoH} sizes="180px" className="max-h-full w-auto max-w-full object-contain" />
            {c.mark && <span className="ml-3 font-heading text-lg font-extrabold">{c.mark}</span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}
