"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { profile } from "@/data/profile";
import { IconArrowUpRight, IconClose, IconGithub, IconMenu } from "@/components/ui/icons";
import { btnPrimarySm } from "@/lib/ui";

const navItems = [
  { href: "/#projects", label: "Проекты" },
  { href: "/#experience", label: "Опыт" },
  { href: "/#skills", label: "Стек" },
  { href: "/#about", label: "Обо мне" },
  { href: "/#contact", label: "Контакты" },
];

const iconButton =
  "grid size-10 place-items-center rounded-full border border-line bg-surface/60 text-muted transition-colors duration-200 hover:border-line-strong hover:text-ink";

const brand = "font-mono text-sm font-medium tracking-tight text-ink";
const navLink = "text-sm text-muted transition-colors duration-200 hover:text-ink";
const mobileLink = "border-b border-line/70 py-4 text-lg font-medium text-ink transition-colors duration-200 hover:text-accent";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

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
        {isHome ? (
          <Link href="/" className={brand}>
            {brandContent}
          </Link>
        ) : (
          // С страницы кейса возвращаемся на главную через tile-переход (data-tiles)
          // eslint-disable-next-line @next/next/no-html-link-for-pages -- намеренная полная загрузка ради tile-перехода
          <a href="/" data-tiles className={brand}>
            {brandContent}
          </a>
        )}

        <nav aria-label="Основная навигация" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) =>
            isHome ? (
              <Link key={item.href} href={item.href} className={navLink}>
                {item.label}
              </Link>
            ) : (
              // С кейса на главную — обычная ссылка с плитками: ведёт на другой документ
              <a key={item.href} href={item.href} data-tiles className={navLink}>
                {item.label}
              </a>
            ),
          )}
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
          className="border-t border-line bg-bg/95 px-5 pb-6 pt-2 backdrop-blur-md md:hidden"
        >
          <nav aria-label="Мобильная навигация" className="flex flex-col">
            {navItems.map((item, index) =>
              isHome ? (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`${mobileLink} animate-rise`}
                  style={{ animationDelay: `${60 + index * 45}ms` }}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  data-tiles
                  onClick={() => setOpen(false)}
                  className={`${mobileLink} animate-rise`}
                  style={{ animationDelay: `${60 + index * 45}ms` }}
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>
          <a
            href={`mailto:${profile.email}`}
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
