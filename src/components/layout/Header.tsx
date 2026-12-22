"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { IconArrowUpRight, IconClose, IconGithub, IconMenu } from "@/components/ui/icons";
import { btnPrimarySm } from "@/lib/ui";

const navItems = [
  { href: "/#projects", label: "Проекты" },
  { href: "/#skills", label: "Стек" },
  { href: "/#about", label: "Обо мне" },
  { href: "/#contact", label: "Контакты" },
];

const iconButton =
  "grid size-10 place-items-center rounded-full border border-line bg-surface/60 text-muted transition-colors duration-200 hover:border-line-strong hover:text-ink";

export function Header() {
  const [open, setOpen] = useState(false);

  // Закрытие мобильного меню по Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="font-mono text-sm font-medium tracking-tight text-ink">
          {profile.name.toLowerCase()}
          <span className="text-accent">.</span>
        </Link>

        <nav aria-label="Основная навигация" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors duration-200 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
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
            <a href={`mailto:${profile.email}`} className={btnPrimarySm}>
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
          className="animate-rise border-t border-line bg-bg/95 px-5 pb-6 pt-2 backdrop-blur-md md:hidden"
        >
          <nav aria-label="Мобильная навигация" className="flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/70 py-4 text-lg font-medium text-ink transition-colors duration-200 hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href={`mailto:${profile.email}`}
            onClick={() => setOpen(false)}
            className={`${btnPrimarySm} mt-5 h-12 w-full`}
          >
            Написать мне
            <IconArrowUpRight className="size-4" />
          </a>
        </div>
      )}
    </header>
  );
}
