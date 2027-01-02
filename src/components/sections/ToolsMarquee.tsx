import Image from "next/image";
import { tools } from "@/content/tools";
import { Icon } from "@/components/ui/Icon";

/** Tools strip: one straight line, moving right to left. Pauses on hover and stays still for reduced motion. */
export function ToolsMarquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="marquee-row flex shrink-0 items-center">
      {tools.map((t) => (
        <li key={t.name} className="flex shrink-0 items-center gap-2.5 whitespace-nowrap px-6 font-heading text-lg font-bold text-ink-muted">
          {t.logo ? <Image src={t.logo} alt={t.name} width={120} height={32} className="h-8 w-auto object-contain grayscale" /> : <><Icon name={t.icon} className="h-5 w-5 text-teal" />{t.name}</>}
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-labelledby="tools-title" className="border-b border-teal/10 bg-white py-7">
      <div className="container-x flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
        <h2 id="tools-title" className="shrink-0 font-heading text-base font-extrabold text-ink">Tools our assistants use every day</h2>
        <div className="marquee relative min-w-0 flex-1 overflow-hidden">{row(false)}{row(true)}</div>
      </div>
    </section>
  );
}
