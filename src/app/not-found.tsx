import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { TileLink } from "@/components/fx/TileLink";
import { btnGhost } from "@/lib/ui";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex flex-1 items-center">
        <div className="mx-auto w-full max-w-6xl px-5 py-24 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Ошибка 404</p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ink sm:text-6xl">Такой страницы нет</h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Возможно, ссылка устарела или в адресе опечатка. Загляните в список проектов — там всё на месте.
          </p>
          <TileLink href="/" className={`${btnGhost} mt-8`}>
            На главную
          </TileLink>
        </div>
      </main>
      <Footer />
    </>
  );
}
