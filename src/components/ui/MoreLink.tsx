import type { ReactNode } from "react";
import { TileLink } from "@/components/fx/TileLink";
import { IconArrowUpRight } from "@/components/ui/icons";

/** Второстепенная ссылка «Подробнее…» на отдельную страницу — с tile-переходом без перезагрузки. */
export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <TileLink
      href={href}
      className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-2 text-sm font-medium text-ink transition-[border-color,color,transform] duration-200 ease-out-soft hover:border-accent hover:text-accent active:scale-[0.98]"
    >
      {children}
      <IconArrowUpRight className="size-4 transition-transform duration-200 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </TileLink>
  );
}
