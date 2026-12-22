"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { profile } from "@/data/profile";
import { IconArrowUpRight, IconClose, IconGithub, IconMenu } from "@/components/ui/icons";
import { TileLink } from "@/components/fx/TileLink";
import { btnPrimarySm } from "@/lib/ui";

const navItems = [
  { href: "/projects/", label: "Проекты" },
  { href: "/experience/", label: "Опыт" },
  { href: "/#skills", label: "Стек" },
  { href: "/about/", label: "Обо мне" },
  { href: "/contacts/", label: "Контакты" },
];

const iconButton =
  "grid size-10 place-items-center rounded-full border border-line bg-surface/60 text-muted transition-colors duration-200 hover:border-line-strong hover:text-ink";

const brand = "font-mono text-sm font-medium tracking-tight text-ink";
const navLink = "text-sm transition-colors duration-200";
const mobileLink = "border-b border-line/70 py-4 text-lg font-medium transition-colors duration-200";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Закрытие мобильного меню по Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const brandContent = (
    <>
      {profile.name.toLowerCase()}
      <span className="text-accent">.</span>
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <TileLink href="/" className={brand}>
          {brandContent}
        </TileLink>

        <nav aria-label="Основная навигация" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const isActive = item.href === pathname;
            return (
              <TileLink
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`${navLink} ${isActive ? "text-accent" : "text-muted hover:text-ink"}`}
              >
                {item.label}
              </TileLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {profile.github && (
            <span className="hidden sm:block">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="Профиль на GitHub" className={iconButton}>
                <IconGithub className="size-4" />
              </a>
            </span>
          )}
          {/* Обёртка, а не hidden на кнопке: у .btn в базовых классах уже есть display, и hidden бы проиграл ему по каскаду */}
          <span className="hidden sm:block">
            <a href={profile.telegram} target="_blank" rel="noreferrer" className={btnPrimarySm}>
              Написать
              <IconArrowUpRight className="size-4" />
            </a>
          </span>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            className={`${iconButton} md:hidden`}
          >
            {open ? <IconClose className="size-5" /> : <IconMenu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-line bg-bg/95 px-5 pb-6 pt-2 backdrop-blur-md md:hidden"
        >
          <nav aria-label="Мобильная навигация" className="flex flex-col">
            {navItems.map((item, index) => {
              const isActive = item.href === pathname;
              return (
                <TileLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`${mobileLink} animate-rise ${isActive ? "text-accent" : "text-ink hover:text-accent"}`}
                  style={{ animationDelay: `${60 + index * 45}ms` }}
                >
                  {item.label}
                </TileLink>
              );
            })}
          </nav>
          <a
            href={profile.telegram}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className={`${btnPrimarySm} animate-rise mt-5 h-12 w-full`}
            style={{ animationDelay: `${60 + navItems.length * 45}ms` } as CSSProperties}
          >
            Написать мне
            <IconArrowUpRight className="size-4" />
          </a>
        </div>
      )}
    </header>
  );
}
